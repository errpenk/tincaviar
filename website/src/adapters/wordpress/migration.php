<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

// 2.0 and 2.1 reused some DOM-position keys for unrelated content. Retain
// the previous IDs as a read-only translation table, never as new storage IDs.
const LEGACY_20 = '162a9f9e0b0473ff28a1cdbb2de260fd05c793c355217ef8f533dfa013cbfd1c';
const FIELD_SCHEMA = 1;

function legacy_fields() {
    static $table;
    return $table ?? ( $table = json_decode( file_get_contents( __DIR__ . '/legacy.json' ), true ) );
}

function legacy_origin() {
    return get_option( 'tc_field_origin', get_option( 'tc_seed_version', '' ) );
}

// Only an explicit 2.0 fingerprint proves that positional overrides date
// from that version. A 2.1 store may already contain overrides from both.
// Prefer review to guessing when the two meanings disagree.
function translate_fields( $slug, $values, $origin ) {
    $fields = $values['fields'] ?? array();
    if ( ! $fields || ! isset( seeds()['records'][ $slug ] ) ) {
        return $values;
    }
    $definitions = seeds()['records'][ $slug ]['fields'];
    if ( ! array_diff_key( $fields, $definitions ) ) {
        return $values;
    }
    $table = legacy_fields();
    $modern = $table['v21'][ $slug ] ?? array();
    $diff = $table['v20Changes'][ $slug ] ?? array();
    $retired = $table['retired'][ $slug ] ?? array();
    $mapped = array();
    foreach ( $fields as $key => $value ) {
        if ( isset( $definitions[ $key ] ) ) {
            continue;
        }
        $later = $modern[ $key ] ?? null;
        $earlier = array_key_exists( $key, $diff ) ? $diff[ $key ] : $later;
        $targets = LEGACY_20 === $origin ? array( $earlier ) : array( $earlier, $later );
        $targets = array_values( array_unique( array_filter( $targets ) ) );
        unset( $values['fields'][ $key ] );
        $target = $targets[0] ?? '';
        if ( 1 === count( $targets ) && isset( $definitions[ $target ] ) && ! isset( $retired[ $key ] ) &&
            ! array_key_exists( $target, $fields ) ) {
            $mapped[ $target ][ $key ] = $value;
        } else {
            $values['pending'][ $key ] = array( 'value' => $value, 'targets' => $targets );
        }
    }
    foreach ( $mapped as $target => $sources ) {
        if ( 1 === count( $sources ) ) {
            $values['fields'][ $target ] = reset( $sources );
        } else {
            // Different generations may point at the same permanent slot.
            foreach ( $sources as $key => $value ) {
                $values['pending'][ $key ] = array( 'value' => $value, 'targets' => array( $target ) );
            }
        }
    }
    if ( empty( $values['fields'] ) ) {
        unset( $values['fields'] );
    }
    return $values;
}

// Serve a translated copy even before the first administrator visit after a
// plugin replacement. No writes on public requests, including draft previews.
function stored_values( $post ) {
    $values = get_post_meta( $post->ID, '_tc_values', true ) ?: array();
    if ( empty( $values['fields'] ) ) {
        return $values;
    }
    return translate_fields( get_post_meta( $post->ID, '_tc_key', true ), $values, legacy_origin() );
}

function note_review( $id, $values ) {
    $ids = get_option( 'tc_field_reviews', array() );
    if ( ! empty( $values['pending'] ) ) {
        $ids[ $id ] = count( $values['pending'] );
    } elseif ( isset( $ids[ $id ] ) ) {
        unset( $ids[ $id ] );
    } else {
        return;
    }
    update_option( 'tc_field_reviews', $ids, false );
}

function migrate_records( $imported ) {
    // Keep an immutable copy of each original record outside the editor's
    // normal save and reset path. A retry cannot replace the original backup.
    add_option( 'tc_field_origin', get_option( 'tc_seed_version', 'new' ), '', false );
    $origin = legacy_origin();
    foreach ( $imported as $slug => $id ) {
        $old = get_post_meta( $id, '_tc_values', true );
        if ( ! is_array( $old ) || get_post_meta( $id, '_tc_key', true ) !== $slug ) {
            continue;
        }
        $values = translate_fields( $slug, $old, $origin );
        if ( $values !== $old ) {
            $key = '_tc_before_schema_' . FIELD_SCHEMA;
            if ( ! metadata_exists( 'post', $id, $key ) ) {
                $backup = array( 'origin' => $origin, 'values' => $old );
                if ( ! add_post_meta( $id, $key, wp_slash( $backup ), true ) || get_post_meta( $id, $key, true ) !== $backup ) {
                    return false;
                }
            }
            // Compare the prior value in the UPDATE. Retry on concurrent edits
            // or database failure without advancing the installed version.
            if ( ! update_post_meta( $id, '_tc_values', wp_slash( $values ), $old ) ||
                get_post_meta( $id, '_tc_values', true ) !== $values ) {
                return false;
            }
        }
        note_review( $id, $values );
    }
    update_option( 'tc_field_schema', FIELD_SCHEMA, false );
    return true;
}
