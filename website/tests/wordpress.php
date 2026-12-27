<?php
// Run inside a test WordPress instance with 'wp eval-file tests/wordpress.php'.
// Only exercise copies of the packaged seed data. No writes or HTTP requests.
defined( 'ABSPATH' ) || exit;

function tc_check( $ok, $test ) {
    if ( ! $ok ) {
        throw new RuntimeException( $test );
    }
}
function tc_page( $rows, $key ) {
    $out = TinCaviar\render_page( $rows[ $key ], $rows );
    tc_check( substr_count( $out, '<h1' ) === 1, 'Heading: ' . $key );
    preg_match( '~<script type="application/ld\+json">(.+?)</script>~s', $out, $meta );
    tc_check( ! empty( json_decode( $meta[1], true )['@graph'] ), 'Structured data: ' . $key );
    return $out;
}
function tc_change( &$row, $label, $value ) {
    foreach ( $row['fields'] as $key => $field ) {
        if ( $label === $field['value'] ) {
            $row['fields'][ $key ]['value'] = $value;
            return;
        }
    }
    throw new RuntimeException( 'No field for ' . $label );
}
$seed = TinCaviar\seeds()['records'];
$rows = $seed;
foreach ( $rows as $slug => $record ) {
    if ( '@global' === $slug ) {
        continue;
    }
    tc_check( tc_page( $rows, $slug ) === TinCaviar\document( $slug ), 'Initial HTML differs: ' . $slug );
}
tc_check( TinCaviar\sitemap( $rows ) === TinCaviar\document( 'sitemap.xml' ), 'Initial sitemap' );
echo "Unchanged page and sitemap parity OK\n";

tc_change( $rows['@home'], 'Lattine per caviale personalizzate', 'Home & «test»' );
tc_change( $rows['@home'], '@@ASSETS@@/images/prestige-portrait.webp', 'https://example.org/mobile.jpg' );
tc_change( $rows['@global'], 'Chi siamo', 'Chi siamo oggi' );
$rows['@global']['fields']['email_sales']['value'] = 'office@example.org';
$rows['@global']['fields']['phone_sales']['value'] = '+39 555 123 000';
$rows['@global']['fields']['whatsapp_sales']['value'] = 'WhatsApp +39 555 321 000';
$home = tc_page( $rows, '@home' );
tc_check( false !== strpos( $home, 'tel:+39555123000' ) && false !== strpos( $home, '"telephone":"+39555123000"' ), 'Shared phone and metadata' );
tc_check( false !== strpos( tc_page( $rows, 'digital-scale' ), 'https://wa.me/39555321000?text=' ), 'WhatsApp product message' );
tc_check( false !== strpos( $home, 'Home &amp; «test»' ) && false !== strpos( $home, 'srcset="https://example.org/mobile.jpg"' ), 'Edited homepage' );
tc_check( false !== strpos( $home, 'mailto:office@example.org' ) && false === strpos( $home, 'info@tincaviar.com' ), 'Updated email' );
$article = 'blog/caviar-tin-sizes';
$rows[ $article ]['body'] = '<p>La nostra <strong>guida</strong></p><script>window.oops()</script>';
$rows[ $article ]['name'] = 'Le misure & i pesi';
$guide = tc_page( $rows, $article );
tc_check( false !== strpos( $guide, 'Chi siamo oggi' ) && false !== strpos( $guide, '<strong>guida</strong>' ) && false === strpos( $guide, '<script>window.oops' ), 'Header and article' );
tc_check( false !== strpos( tc_page( $rows, 'blog' ), 'Le misure &amp; i pesi' ), 'Journal card' );
echo "Homepage, mobile image, global menu, contact and article OK\n";

$rows = $seed;
$key = 'empty-caviar-tins';
$rows[ $key ]['fields']['price_10g']['value'] = 48100;
$rows[ $key ]['fields']['pack_10g']['value'] = 425;
$rows[ $key ]['gallery'][0]['src'] = 'https://example.org/cover.jpg';
$rows[ $key ]['gallery'][] = array( 'src' => 'https://example.org/extra.jpg', 'title' => 'Extra', 'alt' => 'Nuovo', 'caption' => 'Test' );
$stock = tc_page( $rows, $key );
tc_check( false !== strpos( $stock, 'data-cents="48100" data-count="425"' ), 'Box price and size' );
tc_check( false !== strpos( $stock, '<td>425</td>' ) && false !== strpos( tc_page( $rows, 'caviar-tins' ), '<td>425</td>' ), 'Size table' );
tc_check( false !== strpos( $stock, 'src="https://example.org/cover.jpg"' ) && false !== strpos( $stock, 'data-index="7"' ), 'Featured gallery' );
tc_check( false !== strpos( TinCaviar\format_csv( $rows ), '10 g,425,1' ), 'CSV' );
tc_check( false !== strpos( tc_page( $rows, 'wholesale-caviar-tins' ), 'data-pack="425" data-cents="48100"' ), 'Planner price' );
tc_check( false !== strpos( $stock, 'un cartone contiene 425 lattine.' ), 'Standard size note' );
tc_check( false !== strpos( $stock, 'data-credit="Foto TinCaviar"' ), 'Retain gallery image credit' );
$rows[ $key ]['fields']['pack_30g']['value'] = 200;
$rows[ $key ]['fields']['pack_100g']['value'] = 270;
tc_check( false !== strpos( tc_page( $rows, $article ), '1.410 lattine in 6 cartoni' ), 'Guide example' );
tc_check( false !== strpos( tc_page( $rows, '@home' ), '200 lattine da 30 g' ), 'FAQ quantity' );
echo "Prices, carton quantities, gallery, planner and CSV OK\n";

$rows = $seed;
$item = 'digital-scale';
$rows[ $item ]['name'] = 'Bilancia & misure';
$rows[ $item ]['title'] = 'SEO & <test>';
$rows[ $item ]['summary'] = 'Nuova bilancia';
$rows[ $item ]['cover'] = 'https://example.org/scales.jpg';
$rows[ $item ]['fields']['card_equipment']['value'] = 'Subito disponibile';
tc_check( false !== strpos( tc_page( $rows, 'machines-accessories' ), '<span>Subito disponibile</span>' ), 'Edited catalog caption' );
$rows[ $item ]['group'] = 'cold-chain-packaging';
$rows[ $item ]['gallery'][] = array( 'src' => 'https://example.org/more.jpg', 'caption' => 'Test', 'alt' => 'Test' );
$detail = tc_page( $rows, $item );
tc_check( false !== strpos( $detail, '«Bilancia &amp; misure»' ) && false !== strpos( $detail, 'Bilancia &amp; misure a 360°' ), 'Updated inquiry notes and viewer name' );
tc_check( false !== strpos( $detail, '<h1>Bilancia &amp; misure</h1>' ) && false !== strpos( $detail, '<title>SEO &amp; &lt;test&gt;</title>' ), 'Name and title' );
tc_check( false !== strpos( $detail, '<p>Nuova bilancia</p>' ) && false !== strpos( $detail, 'data-angle="2"' ), 'Description and gallery' );
tc_check( false !== strpos( tc_page( $rows, 'cold-chain-packaging' ), 'src="https://example.org/scales.jpg"' ), 'Moved product' );
tc_check( false === strpos( tc_page( $rows, 'caviar-packaging-machines' ), '<h3>Bilancia &amp; misure</h3>' ), 'Removed from old collection' );

$new = 'prodotto-test';
$rows[ $new ] = array_replace( $rows[ $item ], array( 'slug' => $new, 'sort' => -5, 'title' => '', 'description' => '',
    'name' => 'Un prodotto nuovo', 'model' => 'gift', 'body' => '<p>Test body</p>', 'related' => array( 'fish-roe-tins', 'tinplate-caviar-tins' ) ) );
$detail = tc_page( $rows, $new );
tc_check( false !== strpos( $detail, 'href="@@HOME@@/prodotto-test/"' ) && false !== strpos( $detail, 'data-mesh="gift"' ), 'New product URL and model' );
tc_check( false !== strpos( $detail, 'data-quote="fish-roe-tins"' ) && false !== strpos( $detail, 'data-quote="prodotto-test"' ), 'Correct quote targets' );
$grid = tc_page( $rows, 'machines-accessories' );
tc_check( false !== strpos( $grid, '<h3>Un prodotto nuovo</h3>' ) && false !== strpos( $grid, 'id="tc-catalog"' ), 'New catalog card and search' );
$rows['blog/test'] = array_replace( $rows[ $article ], array( 'slug' => 'blog/test', 'name' => 'Nuovo articolo', 'title' => '', 'sort' => -1 ) );
tc_check( false !== strpos( tc_page( $rows, 'blog' ), '<h2>Nuovo articolo</h2>' ) && false !== strpos( tc_page( $rows, 'blog/test' ), '<h1>Nuovo articolo</h1>' ), 'New article' );
unset( $rows[ $item ] );
$map = TinCaviar\sitemap( $rows );
tc_check( false === strpos( $map, '/digital-scale/' ) && false !== strpos( $map, '/prodotto-test/' ) && false !== strpos( $map, '/blog/test/' ), 'Sitemap after changes' );
tc_check( false === strpos( tc_page( $rows, 'machines-accessories' ), 'href="../digital-scale/' ), 'Removed card' );
echo "Products, editing, moves, new model, articles, unpublishing and sitemap OK\n";

$rows = $seed;
unset( $rows['empty-caviar-tins'] );
$wholesale = tc_page( $rows, 'wholesale-caviar-tins' );
tc_check( false === strpos( $wholesale, 'class="planner"' ) && false === strpos( $wholesale, 'data-quote="empty-caviar-tins"' ), 'Retired stock controls' );
tc_check( false === strpos( tc_page( $rows, '@home' ), 'href="./empty-caviar-tins/' ), 'Retired product link' );
echo "Retired product controls and links OK\n";

// Check all model selectors and every generated copy / media field. Marking
// each with a unique value also detects ranges accidentally lost to a later
// render step, e.g. when a related product card is regenerated.
$rows = $seed;
$markers = array();
foreach ( $seed as $slug => $row ) {
    if ( 'product' === $row['type'] ) {
        $test = array_replace( $row, array(
            'slug' => 'new-item', 'name' => 'Modello nuovo', 'title' => 'Test', 'summary' => 'Brief',
            'body' => '<p>Test</p>', 'subtitle' => 'Caption', 'related' => array(),
        ) );
        $view = tc_page( $seed + array( 'new-item' => $test ), 'new-item' );
        tc_check( false !== strpos( $view, 'data-mesh="' . $row['model'] . '"' ), 'Reused model ' . $slug );
        $renamed = $seed;
        $renamed[ $slug ]['name'] = 'Nuovo nome';
        tc_check( false !== strpos( tc_page( $renamed, $slug ), '<h1>Nuovo nome</h1>' ), 'Rename ' . $slug );
    }
    foreach ( $row['fields'] as $key => $field ) {
        if ( in_array( $field['kind'], array( 'phone', 'email', 'number' ), true ) || ! empty( $field['dialog'] ) ) {
            continue;
        }
        $token = 'tc-field-' . count( $markers ) . '-test';
        $markers[ $token ] = $slug . ' / ' . $key;
        $prefix = in_array( $field['kind'], array( 'url', 'image' ), true ) ? 'https://example.org/' : '';
        $rows[ $slug ]['fields'][ $key ]['value'] = $prefix . $token;
    }
}
$count = count( $markers );
foreach ( $rows as $slug => $row ) {
    if ( 'global' !== $row['type'] ) {
        preg_match_all( '~tc-field-\d+-test~', tc_page( $rows, $slug ), $matches );
        foreach ( $matches[0] as $token ) {
            unset( $markers[ $token ] );
        }
    }
}
tc_check( ! $markers, 'Fields not rendered: ' . implode( ', ', array_slice( $markers, 0, 5 ) ) );
echo "Product titles, reusable viewers and $count editable text, link and image fields OK\n";

// The optional Node service receives a public list, not the raw editorial data.
$rows = $seed;
unset( $rows['digital-scale'], $rows['wholesale-caviar-tins'] );
$rows['@global']['fields']['email_sales']['value'] = 'sales@example.org';
$rows['empty-caviar-tins']['fields']['pack_30g']['value'] = 200;
$rows['empty-caviar-tins']['name'] = 'Lattine aggiornate';
$rows['bilancia-test'] = array(
    'type' => 'product', 'name' => 'Nuova bilancia', 'slug' => 'bilancia-test',
    'category' => 'accessory', 'fields' => array( 'private' => 'internal' ),
);
$catalog = TinCaviar\quote_catalog( $rows );
$products = array_column( $catalog['products'], null, 'slug' );
tc_check( ! isset( $products['digital-scale'] ) && ! isset( $products['wholesale-caviar-tins'] ), 'Retired items in mail catalog' );
tc_check( 'Nuova bilancia' === $products['bilancia-test']['name'] && ! isset( $products['bilancia-test']['fields'] ), 'New product in mail catalog' );
tc_check( 'Lattine aggiornate' === $products['empty-caviar-tins']['name'] && ! empty( $products['tin-tool-sterilizer']['tailored'] ), 'Updated mail name and units' );
tc_check( isset( $products['special-caviar-tins'], $products['supply-agreement'] ), 'Inquiry-only services in catalog' );
tc_check( 200 === $catalog['cartons']['30 g'] && 'sales@example.org' === $catalog['recipient'], 'Mail carton size and address' );
echo "Published mail catalog OK\n";
