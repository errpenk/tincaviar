<?php
// Run with 'wp eval-file tests/wordpress-migration.php' on an active installation.
// Exercise the packaged maps and renderer in memory, without migrating any posts.
defined( 'ABSPATH' ) || exit;

$check = static function ( $ok, $subject ) {
    if ( ! $ok ) {
        throw new RuntimeException( $subject );
    }
};
$translate = static function ( $slug, $fields, $origin ) use ( $check ) {
    $values = array( 'summary' => 'Keep me', 'fields' => $fields );
    $result = TinCaviar\translate_fields( $slug, $values, $origin );
    $check( 'Keep me' === $result['summary'], "$slug lost unrelated content" );
    $check( $result === TinCaviar\translate_fields( $slug, $result, $origin ), "$slug changed on a second pass" );
    $check( count( $fields ) === count( $result['fields'] ?? array() ) + count( $result['pending'] ?? array() ), "$slug lost or duplicated values" );
    return $result;
};

$table = TinCaviar\legacy_fields();
$rows = TinCaviar\seeds()['records'];
// SHA-256 of records.json from the released 2.0 package.
$check( '162a9f9e0b0473ff28a1cdbb2de260fd05c793c355217ef8f533dfa013cbfd1c' === TinCaviar\LEGACY_20, 'Unrecognized 2.0 fingerprint' );
$counts = array( '2.0' => 0, '2.1' => 0, 'ambiguous' => 0, 'retired' => 0 );
foreach ( $table['v21'] as $slug => $later ) {
    $earlier = array_filter( array_replace( $later, $table['v20Changes'][ $slug ] ?? array() ) );
    $retired = $table['retired'][ $slug ] ?? array();
    // Each legacy key doubles as a unique edit so swaps cannot pass as a matching count.
    foreach ( array( '2.0' => $earlier, '2.1' => $later ) as $version => $map ) {
        $keys = array_keys( $map );
        $origin = '2.0' === $version ? TinCaviar\LEGACY_20 : '';
        $result = $translate( $slug, array_combine( $keys, $keys ), $origin );
        $counts[ $version ] += count( $keys );
        foreach ( $map as $key => $target ) {
            $subject = "$version $slug $key -> $target";
            $removed = isset( $retired[ $target ] );
            $check( $removed !== isset( $rows[ $slug ]['fields'][ $target ] ), "Invalid or reused slot $subject" );
            if ( isset( $earlier[ $key ] ) && $earlier[ $key ] !== $target ) {
                // A 2.1 site can still hold 2.0 overrides. Never guess which slot to edit.
                $expected = array( 'value' => $key, 'targets' => array( $earlier[ $key ], $target ) );
                $check( $expected === ( $result['pending'][ $key ] ?? null ), "Ambiguity lost for $subject" );
                $counts['ambiguous']++;
            } elseif ( $removed ) {
                // A legacy edit of a removed field is still visible for review.
                $expected = array( 'value' => $key, 'targets' => array( $target ) );
                $check( $expected === ( $result['pending'][ $key ] ?? null ), "Retired slot lost for $subject" );
            } else {
                $check( $key === ( $result['fields'][ $target ] ?? null ), "Wrong destination for $subject" );
            }
        }
    }
    foreach ( $retired as $key => $definition ) {
        foreach ( array( TinCaviar\LEGACY_20, '' ) as $origin ) {
            $result = $translate( $slug, array( $key => 'retired' ), $origin );
            $expected = array( 'value' => 'retired', 'targets' => array() );
            $check( $expected === ( $result['pending'][ $key ] ?? null ), "Retired edit lost for $slug $key" );
        }
        $counts['retired']++;
    }
}
$check( array( '2.0' => 2637, '2.1' => 2860, 'ambiguous' => 53, 'retired' => 41 ) === $counts, 'Incomplete legacy maps' );

// Different generations can address the same slot. Preserve both edits for review.
$edits = array( 'f_5fdd9568a19cce87' => '0', 'f_3c9d38133d9d3796' => '' );
$result = $translate( '@global', $edits, '' );
foreach ( $edits as $key => $value ) {
    $expected = array( 'value' => $value, 'targets' => array( 'tc00002' ) );
    $check( $expected === ( $result['pending'][ $key ] ?? null ), "Collision lost for $key" );
}
$edits = array( 'tc00420' => 'Current', 'f_04e3e8ceb88eceda' => 'Old', 'f_unknown' => 'Other' );
$result = $translate( '@home', $edits, TinCaviar\LEGACY_20 );
$check( array( 'tc00420' => 'Current' ) === $result['fields'], 'Permanent key overwritten' );
$check( array( 'value' => 'Old', 'targets' => array( 'tc00420' ) ) === $result['pending']['f_04e3e8ceb88eceda'], 'Superseded edit lost' );
$check( array( 'value' => 'Other', 'targets' => array() ) === $result['pending']['f_unknown'], 'Unknown edit lost' );

// Real 2.0 homepage positions, independent of the translation table under test.
$edits = array(
    'f_04e3e8ceb88eceda' => 'My comparison',
    'f_7068102a40a51421' => '/brand.jpg',
    'f_90d922756ffd50a8' => '/plain.jpg',
    'f_079be64c926da32d' => '/carton.jpg',
    'f_39c69b2dd6e8adb7' => '/empty.jpg',
);
$result = $translate( '@home', $edits, TinCaviar\LEGACY_20 );
foreach ( $result['fields'] as $key => $value ) {
    $rows['@home']['fields'][ $key ]['value'] = $value;
}
$html = TinCaviar\render_page( $rows['@home'], $rows );
$check( false !== strpos( $html, 'id="compare-title">My comparison</h2>' ), 'Comparison title missing' );
$check( false !== strpos( $html, 'id="newsletter">Lascia la tua e-mail' ), 'Footer newsletter overwritten' );
$check( preg_match( '~<div class="wipe"[^>]*>\s*<img [^>]*src="/brand.jpg"[^>]*>\s*<img [^>]*src="/plain.jpg"~', $html ), 'Wrong comparison images' );
$check( preg_match( '~id="wholesale-caviar-tins"[^>]*>(?:(?!</details>).)*?<div class="chapter-copy"><img [^>]*src="/carton.jpg"~s', $html ), 'Wrong wholesale image' );
$check( preg_match( '~id="empty-caviar-tins"[^>]*><summary><img [^>]*src="/empty.jpg"~', $html ), 'Wrong empty tin image' );

// Changing one label must not overwrite other occurrences or the narrow-screen variant.
$rows['caviar-tins']['fields']['tc00684']['value'] = 'Full vacuum label';
$rows['caviar-tins']['fields']['tc02887']['value'] = 'Short label';
$catalog = TinCaviar\render_page( $rows['caviar-tins'], $rows );
$check( preg_match( '~<a [^>]*data-filter="vacuum"[^>]*data-short="Short label"[^>]*>Full vacuum label</a>~', $catalog ), 'Category label mismatch' );
$check( 1 === substr_count( $catalog, 'Full vacuum label' ) && 1 === substr_count( $catalog, 'Short label' ), 'Leaking category label' );

echo 'Read-only migration checks passed ' . json_encode( $counts ) . PHP_EOL;
