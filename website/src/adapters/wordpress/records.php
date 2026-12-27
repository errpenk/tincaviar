<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

const TYPES = array(
    'tc_product'  => 'product',
    'tc_page'     => 'page',
    'tc_article'  => 'article',
    'tc_settings' => 'global',
);

function register_types() {
    $labels = array( 'tc_product' => '产品', 'tc_article' => '文章', 'tc_page' => '页面', 'tc_settings' => '全站设置' );
    foreach ( $labels as $type => $name ) {
        $product = 'tc_product' === $type;
        $can_add = $product || 'tc_article' === $type;
        $caps = $can_add ? array() : array( 'create_posts' => 'do_not_allow' );
        if ( 'tc_settings' === $type ) {
            foreach ( array( 'delete_posts', 'delete_others_posts', 'delete_published_posts', 'delete_private_posts' ) as $cap ) {
                $caps[ $cap ] = 'do_not_allow';
            }
        }
        register_post_type( $type, array(
            'labels' => array(
                'name' => $name, 'singular_name' => $name, 'menu_name' => $product ? 'TinCaviar' : $name,
                'all_items' => $product ? '全部产品' : $name, 'add_new' => '添加' . $name,
                'add_new_item' => '添加' . $name, 'edit_item' => '编辑' . $name,
                'search_items' => '搜索' . $name, 'not_found' => '没有找到' . $name,
            ),
            // WordPress owns the editing interface. Storefront URLs are handled separately.
            'public' => false, 'show_ui' => true, 'show_in_rest' => false,
            'show_in_menu' => $product ? true : 'edit.php?post_type=tc_product',
            'show_in_admin_bar' => false, 'menu_icon' => 'dashicons-store',
            'supports' => 'tc_settings' === $type ? false : array( 'title' ),
            'capability_type' => 'page', 'map_meta_cap' => true, 'capabilities' => $caps,
            'rewrite' => false, 'query_var' => false, 'delete_with_user' => false,
        ) );
    }
}
add_action( 'init', __NAMESPACE__ . '\\register_types', 5 );

// Remember imported keys even after permanent deletion. Updating a ZIP should
// neither reset editorial changes nor resurrect a discontinued product.
function install_records() {
    $version = hash_file( 'sha256', __DIR__ . '/records.json' );
    $schema = (int) get_option( 'tc_field_schema' );
    if ( $schema > FIELD_SCHEMA || ( $schema === FIELD_SCHEMA && get_option( 'tc_seed_version' ) === $version && ! get_option( 'tc_migration_retry' ) ) ) {
        return;
    }
    if ( ! post_type_exists( 'tc_product' ) ) {
        register_types();
    }
    if ( time() - (int) get_option( 'tc_importing', 0 ) > 300 ) {
        delete_option( 'tc_importing' );
    }
    if ( ! add_option( 'tc_importing', time(), '', false ) ) {
        return;
    }
    try {
        $imported = get_option( 'tc_seed_ids', array() );
        if ( ! migrate_records( $imported ) ) {
            update_option( 'tc_migration_retry', 1, false );
            return;
        }
        delete_option( 'tc_migration_retry' );
        $complete = true;
        foreach ( seeds()['records'] as $slug => $record ) {
            if ( isset( $imported[ $slug ] ) ) {
                continue;
            }
            $type = array_search( $record['type'], TYPES, true );
            $id = wp_insert_post( wp_slash( array(
                'post_type' => $type, 'post_name' => sanitize_title( basename( $slug ) ),
                'post_status' => 'publish', 'post_title' => $record['name'],
                'comment_status' => 'closed', 'ping_status' => 'closed',
                'meta_input' => array( '_tc_key' => $slug ),
            ) ), true );
            if ( is_wp_error( $id ) ) {
                $complete = false;
                continue;
            }
            $imported[ $slug ] = $id;
            update_option( 'tc_seed_ids', $imported, false );
        }
        if ( $complete ) {
            update_option( 'tc_seed_version', $version, false );
        }
    } finally {
        delete_option( 'tc_importing' );
    }
}
register_activation_hook( __DIR__ . '/tincaviar.php', __NAMESPACE__ . '\\install_records' );
add_action( 'admin_init', static function () {
    if ( current_user_can( 'manage_options' ) && ! wp_doing_ajax() ) {
        install_records();
    }
} );

function record_defaults( $post ) {
    $slug = get_post_meta( $post->ID, '_tc_key', true );
    if ( isset( seeds()['records'][ $slug ] ) ) {
        return seeds()['records'][ $slug ];
    }
    $record = array(
        'slug' => $slug, 'type' => TYPES[ $post->post_type ], 'name' => '',
        'title' => '', 'description' => '', 'cover' => '', 'summary' => '',
        'body' => '', 'fields' => array(), 'sort' => 1000,
    );
    if ( 'product' === $record['type'] ) {
        $record += array(
            'subtitle' => '', 'group' => 'empty', 'category' => 'requestTin',
            'model' => '', 'related' => array(), 'gallery' => array(),
        );
        $record['fields'] = array(
            'viewer_instructions' => array(
                'group' => '360° 预览', 'kind' => 'textarea', 'label' => '模型说明（留空使用默认提示）', 'value' => '',
            ),
            'viewer_note' => array(
                'group' => '360° 预览', 'kind' => 'textarea', 'label' => '模型下方询价按钮的预填备注（可选）', 'value' => '',
            ),
        );
    }
    return $record;
}

function record_for( $post ) {
    $record = record_defaults( $post );
    $overrides = stored_values( $post );
    // Persist only the user's edits. New fields shipped in subsequent
    // releases are picked up automatically, with no database migration.
    foreach ( $overrides['fields'] ?? array() as $key => $value ) {
        if ( isset( $record['fields'][ $key ] ) ) {
            $record['fields'][ $key ]['value'] = $value;
        }
    }
    unset( $overrides['fields'] );
    $record = array_replace( $record, array_intersect_key( $overrides, $record ) );
    $record['name'] = $post->post_title;
    if ( 'product' === $record['type'] && ! isset( seeds()['records'][ $record['slug'] ] ) ) {
        $record['category'] = false === strpos( $record['group'], '-' ) ? 'requestTin' : 'accessory';
    }
    return $record;
}

function preview_id() {
    if ( ! isset( $_GET['tc_preview'], $_GET['_tc_nonce'] ) ) {
        return 0;
    }
    $id = absint( $_GET['tc_preview'] );
    if ( ! isset( TYPES[ get_post_type( $id ) ] ) || ! current_user_can( 'edit_post', $id ) ||
         ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['_tc_nonce'] ) ), 'tc_preview_' . $id ) ) {
        return 0;
    }
    return $id;
}

function published_records() {
    // A v1 installation replaced via SFTP has no CPT rows until the first
    // administrator visit. Keep its storefront available in that interval.
    if ( ! get_option( 'tc_seed_version' ) && ! get_option( 'tc_seed_ids' ) ) {
        return seeds()['records'];
    }
    $posts = get_posts( array(
        'post_type' => array_keys( TYPES ), 'post_status' => 'publish', 'has_password' => false,
        'posts_per_page' => -1, 'orderby' => 'ID', 'order' => 'ASC', 'update_post_term_cache' => false,
    ) );
    $preview = preview_id();
    if ( $preview && in_array( get_post_status( $preview ), array( 'draft', 'pending', 'future', 'private' ), true ) ) {
        $posts[] = get_post( $preview );
    }
    $records = array();
    foreach ( $posts as $post ) {
        $record = record_for( $post );
        if ( '' !== $record['slug'] ) {
            $records[ $record['slug'] ] = $record;
        }
    }
    return $records;
}

// A permanent slug keeps saved inquiries and cross-links valid after renames.
function assign_key( $id, $post ) {
    if ( ! in_array( $post->post_type, array( 'tc_product', 'tc_article' ), true ) ||
         in_array( $post->post_status, array( 'auto-draft', 'trash' ), true ) || get_post_meta( $id, '_tc_key', true ) ) {
        return;
    }
    $prefix = 'tc_article' === $post->post_type ? 'blog/' : '';
    $slug = sanitize_title( $post->post_title );
    if ( ! preg_match( '/^[a-z][a-z0-9-]*$/', $slug ) || preg_match( '/^(?:wp-|feed$|index$|author$|category$|tag$|search$)/', $slug ) ) {
        $slug = ( $prefix ? 'articolo-' : 'prodotto-' ) . $id;
    }
    $base = substr( $slug, 0, 150 );
    $routes = json_decode( file_get_contents( __DIR__ . '/routes.json' ), true );
    $key = $prefix . $base;
    $suffix = 1;
    while ( isset( seeds()['records'][ $key ] ) || isset( $routes['redirects'][ '/' . $key . '/' ] ) ||
        get_page_by_path( $key ) || get_posts( array(
            'post_type' => array_keys( TYPES ), 'post_status' => array_keys( get_post_stati() ),
            'fields' => 'ids', 'meta_key' => '_tc_key', 'meta_value' => $key, 'posts_per_page' => 1,
        ) ) ) {
        $key = $prefix . $base . '-' . ++$suffix;
    }
    update_post_meta( $id, '_tc_key', $key );
}
add_action( 'save_post', __NAMESPACE__ . '\\assign_key', 5, 2 );

if ( is_admin() ) {
    require_once __DIR__ . '/admin.php';
}
