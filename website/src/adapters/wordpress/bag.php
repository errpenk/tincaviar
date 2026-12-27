<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

const BAG_LIMIT = 32 * MB_IN_BYTES;
const BAG_FIELDS = array( 'quantity', 'boxQuantity', 'size', 'preferred', 'notes', 'boxNotes' );

// Keep private artwork out of the media library and the user metadata cache.
// One row per account in this site's table makes a whole edit a single write.
function bag_table() {
    global $wpdb;
    return $wpdb->prefix . 'tc_bags';
}

function bag_install() {
    global $wpdb;
    if ( get_option( 'tc_bag_schema' ) ) {
        return;
    }
    $table = bag_table();
    $charset = $wpdb->get_charset_collate();
    $ok = $wpdb->query( "CREATE TABLE IF NOT EXISTS $table (
        user_id bigint(20) unsigned NOT NULL,
        version char(36) NOT NULL,
        visible_count smallint unsigned NOT NULL,
        items longtext NOT NULL,
        PRIMARY KEY (user_id)
    ) $charset" );
    bag_require( false !== $ok, 500 );
    update_option( 'tc_bag_schema', 1 );
}

function bag_forget( $user_id ) {
    global $wpdb;
    if ( get_option( 'tc_bag_schema' ) ) {
        $wpdb->delete( bag_table(), array( 'user_id' => $user_id ), array( '%d' ) );
    }
}
add_action( 'delete_user', __NAMESPACE__ . '\\bag_forget' );
add_action( 'remove_user_from_blog', __NAMESPACE__ . '\\bag_forget' );

function bag_account( $back ) {
    global $wpdb;
    $user = get_current_user_id();
    $table = bag_table();
    $row = get_option( 'tc_bag_schema' ) ? $wpdb->get_row( $wpdb->prepare(
        "SELECT visible_count, version FROM $table WHERE user_id = %d", $user
    ) ) : null;
    $account = array(
        'scope'    => wp_hash( 'tc_bag:' . get_current_blog_id() . ':' . $user, 'nonce' ),
        'endpoint' => admin_url( 'admin-ajax.php?action=tc_bag', 'relative' ),
        'nonce'    => wp_create_nonce( 'tc_bag_' . get_current_blog_id() ),
        'logout'   => esc_url_raw( wp_specialchars_decode( wp_logout_url( $back ), ENT_QUOTES ) ),
        'count'    => (int) ( $row->visible_count ?? 0 ),
        'version'  => $row->version ?? '0',
    );
    return '<script type="application/json" id="tc-account">' .
        wp_json_encode( $account, JSON_HEX_TAG | JSON_HEX_QUOT | JSON_HEX_AMP | JSON_HEX_APOS ) . '</script>';
}

function bag_require( $valid, $status = 400 ) {
    if ( ! $valid ) {
        wp_send_json( array( 'error' => 'tc_bag' ), $status );
    }
}

function bag_id( $id ) {
    return is_string( $id ) && preg_match( '/^(?:[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}|\d{1,10}(?:-\d{1,10}){3})$/iD', $id );
}

function bag_check_value( $value, $path = '' ) {
    if ( null === $value ) {
        return;
    }
    if ( in_array( $path, array( 'preview', 'design.logoFile', 'design.boxLogoFile', 'design.boxMatch.logoFile' ), true ) ) {
        bag_require( is_object( $value ) && isset( $value->__tcBlob ) && 1 === count( (array) $value ) );
        $data = $value->__tcBlob;
        bag_require( is_string( $data ) && preg_match( '~^data:(image/(?:png|jpeg|webp));base64,~', $data, $match ) );
        bag_require( strlen( $data ) <= 4 * ceil( 8 * MB_IN_BYTES / 3 ) + strlen( $match[0] ), 413 );
        $bytes = base64_decode( substr( $data, strlen( $match[0] ) ), true );
        bag_require( false !== $bytes && strlen( $bytes ) <= 8 * MB_IN_BYTES );
        $image = @getimagesizefromstring( $bytes );
        bag_require( $image && $image['mime'] === $match[1] && $image[0] * $image[1] <= 25000000 );
        return;
    }
    if ( is_object( $value ) ) {
        foreach ( $value as $key => $child ) {
            bag_require( ! in_array( $key, array( '__proto__', 'constructor', 'prototype', '__tcBlob' ), true ) );
            bag_check_value( $child, $path ? $path . '.' . $key : $key );
        }
    } else {
        bag_require( ! is_array( $value ) && ( ! is_string( $value ) || strlen( $value ) <= 4096 ) );
    }
}

function bag_check_field( $key, $value ) {
    if ( 'quantity' === $key || 'boxQuantity' === $key ) {
        bag_require( null === $value || ( is_int( $value ) && $value > 0 && $value <= 999999999 ) );
    } else {
        bag_require( is_string( $value ) && strlen( $value ) <= 4096 );
    }
}

function bag_check_item( $item ) {
    bag_require( is_object( $item ) && bag_id( $item->id ?? null ) );
    bag_require( is_string( $item->slug ?? null ) && preg_match( '/^[a-z0-9-]{1,200}$/D', $item->slug ) );
    $keys = array_merge( BAG_FIELDS, array( 'id', 'slug', 'unit', 'created', 'revision', 'direct', 'part', 'title', 'design', 'preview' ) );
    bag_require( ! array_diff( array_keys( (array) $item ), $keys ) );
    foreach ( array_merge( BAG_FIELDS, array( 'title', 'unit' ) ) as $key ) {
        if ( isset( $item->$key ) ) {
            bag_check_field( $key, $item->$key );
        }
    }
    bag_require( ! isset( $item->part ) || in_array( $item->part, array( 'tin', 'box' ), true ) );
    bag_require( ! isset( $item->design ) || is_object( $item->design ) );
    bag_require( ! isset( $item->design->gift ) || is_bool( $item->design->gift ) );
    bag_check_value( $item );
}

function bag_changes( $request, $items ) {
    $rows = array_column( $items, null, 'id' );
    $seen = array();
    foreach ( array( 'put', 'remove', 'patch' ) as $op ) {
        $changes = $request->$op ?? array();
        bag_require( is_array( $changes ) && count( $changes ) <= 100 );
        foreach ( $changes as $change ) {
            $id = 'remove' === $op ? $change : ( $change->id ?? null );
            bag_require( bag_id( $id ) && ! isset( $seen[ $id ] ) );
            $seen[ $id ] = true;
            if ( 'remove' === $op ) {
                unset( $rows[ $id ] );
            } elseif ( 'put' === $op ) {
                bag_check_item( $change );
                $rows[ $id ] = $change;
            } else {
                bag_require( isset( $rows[ $id ] ), 409 );
                bag_require( is_object( $change->changes ?? null ) );
                foreach ( $change->changes as $key => $value ) {
                    bag_require( in_array( $key, BAG_FIELDS, true ) );
                    if ( '' === $value ) {
                        unset( $rows[ $id ]->$key );
                    } else {
                        // A quantity edit never needs to decode the saved artwork.
                        bag_check_field( $key, $value );
                        $rows[ $id ]->$key = $value;
                    }
                }
            }
        }
    }
    bag_require( count( $rows ) <= 100, 413 );
    return array_values( $rows );
}

function bag_request() {
    global $wpdb;
    $user = get_current_user_id();
    bag_require( $user, 401 );
    bag_require( wp_verify_nonce( $_SERVER['HTTP_X_TC_NONCE'] ?? '', 'tc_bag_' . get_current_blog_id() ), 403 );
    bag_require( 'POST' === $_SERVER['REQUEST_METHOD'], 405 );
    bag_require( preg_match( '~^application/json(?:;|$)~i', $_SERVER['CONTENT_TYPE'] ?? '' ), 415 );
    bag_require( (int) ( $_SERVER['CONTENT_LENGTH'] ?? 0 ) <= BAG_LIMIT, 413 );
    $raw = file_get_contents( 'php://input', false, null, 0, BAG_LIMIT + 1 );
    bag_require( strlen( $raw ) <= BAG_LIMIT, 413 );
    $request = json_decode( $raw, false, 12 );
    unset( $raw );
    bag_require( is_object( $request ) && in_array( $request->op ?? null, array( 'list', 'save', 'check' ), true ) );
    bag_require( ! array_diff( array_keys( (array) $request ), array( 'op', 'version', 'put', 'remove', 'patch' ) ) );

    bag_install();
    $table = bag_table();
    // Confirm an open quote is still current before exporting or sending it.
    // This check needs neither the artwork nor a write.
    $fields = 'check' === $request->op ? 'version, visible_count' : '*';
    $row = $wpdb->get_row( $wpdb->prepare( "SELECT $fields FROM $table WHERE user_id = %d", $user ) );
    bag_require( ! $wpdb->last_error, 500 );
    $version = $row->version ?? '0';
    $count = (int) ( $row->visible_count ?? 0 );
    if ( 'check' === $request->op ) {
        bag_require( ( $request->version ?? null ) === $version, 409 );
        wp_send_json( compact( 'version', 'count' ) );
    }
    $items = json_decode( $row->items ?? '[]' );
    bag_require( is_array( $items ), 500 );
    $flags = JSON_UNESCAPED_SLASHES;
    if ( 'list' === $request->op ) {
        wp_send_json( compact( 'version', 'count', 'items' ), 200, $flags );
    }
    bag_require( ( $request->version ?? null ) === $version, 409 );
    $items = bag_changes( $request, $items );
    $json = wp_json_encode( $items, $flags );
    bag_require( false !== $json && strlen( $json ) <= BAG_LIMIT, 413 );
    if ( $json !== ( $row->items ?? '[]' ) ) {
        $count = 0;
        foreach ( $items as $item ) {
            $count += ! empty( $item->design->gift ) && empty( $item->part ) ? 2 : 1;
        }
        // Check the previous version again in the write itself. A concurrent
        // first save is also protected by the unique user_id primary key.
        $next = wp_generate_uuid4();
        $data = array( 'version' => $next, 'visible_count' => $count, 'items' => $json );
        if ( $row ) {
            $saved = $wpdb->update( $table, $data, array( 'user_id' => $user, 'version' => $version ) );
        } else {
            $saved = $wpdb->query( $wpdb->prepare(
                "INSERT IGNORE INTO $table (user_id, version, visible_count, items) VALUES (%d, %s, %d, %s)",
                $user, $next, $count, $json
            ) );
        }
        bag_require( false !== $saved, 500 );
        bag_require( 1 === $saved, 409 );
        $version = $next;
    }
    wp_send_json( compact( 'version', 'count' ) );
}
add_action( 'wp_ajax_tc_bag', __NAMESPACE__ . '\\bag_request' );
add_action( 'wp_ajax_nopriv_tc_bag', __NAMESPACE__ . '\\bag_request' );
