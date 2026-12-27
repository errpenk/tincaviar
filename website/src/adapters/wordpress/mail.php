<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

// The mail service needs exactly the public options in the quote form, plus
// the business address and pack sizes. Never export visitors, drafts or bags.
function quote_catalog( $records ) {
    $base = seeds()['records'];
    $products = array_column( seeds()['requests'], null, 'slug' );
    foreach ( $products as $slug => $product ) {
        // A few inquiry-only services have no dedicated page.
        if ( isset( $base[ $slug ] ) && ! isset( $records[ $slug ] ) ) {
            unset( $products[ $slug ] );
        }
    }
    foreach ( $records as $slug => $record ) {
        if ( 'product' === $record['type'] ) {
            $products[ $slug ] = array(
                'slug'     => $slug,
                'name'     => $record['name'],
                'category' => $record['category'],
                'tailored' => ! empty( $products[ $slug ]['tailored'] ),
            );
        } elseif ( isset( $products[ $slug ] ) && $record['name'] !== $base[ $slug ]['name'] ) {
            $products[ $slug ]['name'] = $record['name'];
        }
    }
    return array(
        'products'  => array_values( $products ),
        'cartons'   => carton_sizes( edited_variants( $records ) ),
        'recipient' => $records['@global']['fields']['email_sales']['value'] ?? '',
    );
}

add_action( 'rest_api_init', static function () {
    register_rest_route( 'tincaviar/v1', '/quote-catalog', array(
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'callback'            => static function () {
            if ( preview_id() ) {
                return new \WP_Error( 'tc_preview', 'Published catalog only.', array( 'status' => 400 ) );
            }
            return new \WP_REST_Response( quote_catalog( published_records() ), 200, array(
                'Cache-Control' => 'no-store', 'X-Robots-Tag' => 'noindex',
            ) );
        },
    ) );
} );
