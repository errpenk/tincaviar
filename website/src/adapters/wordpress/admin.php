<?php
namespace TinCaviar;

defined( 'ABSPATH' ) || exit;

add_action( 'admin_enqueue_scripts', static function ( $hook ) {
    if ( ! in_array( $hook, array( 'post.php', 'post-new.php' ), true ) || ! isset( TYPES[ get_current_screen()->post_type ] ) ) {
        return;
    }
    wp_enqueue_media();
    wp_enqueue_style( 'tc-admin', plugins_url( 'admin.css', __FILE__ ), array(), filemtime( __DIR__ . '/admin.css' ) );
    wp_enqueue_script( 'tc-admin', plugins_url( 'admin.js', __FILE__ ), array( 'media-editor' ), filemtime( __DIR__ . '/admin.js' ), true );
} );

function record_link( $post ) {
    $slug = get_post_meta( $post->ID, '_tc_key', true );
    if ( ! $slug || 'trash' === $post->post_status ) {
        return '';
    }
    $link = route_url( '@global' === $slug ? '@home' : $slug );
    if ( 'publish' !== $post->post_status ) {
        $link = add_query_arg( array( 'tc_preview' => $post->ID, '_tc_nonce' => wp_create_nonce( 'tc_preview_' . $post->ID ) ), $link );
    }
    return '<a href="' . esc_url( $link ) . '" target="_blank" rel="noopener">' .
        ( 'publish' === $post->post_status ? '查看网站' : '预览已保存的草稿' ) . '</a>';
}

add_filter( 'post_row_actions', static function ( $actions, $post ) {
    if ( isset( TYPES[ $post->post_type ] ) ) {
        unset( $actions['inline hide-if-no-js'] );
        if ( 'trash' !== $post->post_status ) {
            $actions['tc_view'] = record_link( $post );
        }
    }
    return $actions;
}, 10, 2 );

add_action( 'add_meta_boxes', static function ( $type, $post ) {
    if ( ! isset( TYPES[ $type ] ) ) {
        return;
    }
    remove_meta_box( 'slugdiv', $type, 'normal' );
    add_meta_box( 'tc-content', 'TinCaviar · 网站内容', __NAMESPACE__ . '\\edit_record', $type, 'normal', 'high' );
    if ( 'tc_settings' === $type ) {
        remove_meta_box( 'submitdiv', $type, 'side' );
        add_meta_box( 'tc-save', '全站设置', static function () {
            echo '<p>这些设置会同步应用到全站。</p>';
            submit_button( '保存更改', 'primary', 'save', false );
        }, $type, 'side', 'high' );
    }
}, 10, 2 );

function edit_image( $src ) {
    $url = str_replace( '@@ASSETS@@/', asset_root(), (string) $src );
    echo '<div class="tc-image"><img alt=""' . ( $src ? ' src="' . esc_url( $url ) . '"' : ' hidden' ) . '>';
    echo '<input type="hidden" data-src value="' . esc_attr( $src ) . '">';
    echo '<button type="button" class="button" data-action="image">从媒体库选择</button></div>';
}

function edit_photo( $photo ) {
    echo '<div class="tc-photo">';
    edit_image( $photo['src'] );
    echo '<div>';
    foreach ( array( 'title' => '图片标题', 'caption' => '图片说明', 'alt' => '替代文字' ) as $key => $label ) {
        if ( 'title' === $key && ! isset( $photo['title'] ) ) {
            continue;
        }
        echo '<label>' . esc_html( $label ) . '<input type="text" data-photo="' . esc_attr( $key ) . '" value="' . esc_attr( $photo[ $key ] ?? '' ) . '"></label>';
    }
    echo '</div><div class="tc-tools">';
    foreach ( array( 'up' => '上移', 'down' => '下移', 'remove' => '移除' ) as $key => $label ) {
        echo '<button class="button-link" type="button" data-action="' . $key . '">' . $label . '</button>';
    }
    echo '</div></div>';
}

function edit_select( $choices, $value, $empty = null ) {
    echo '<select>';
    if ( null !== $empty ) {
        echo '<option value="">' . esc_html( $empty ) . '</option>';
    }
    foreach ( $choices as $key => $name ) {
        echo '<option value="' . esc_attr( $key ) . '" ' . selected( $value, $key, false ) . '>' . esc_html( $name ) . '</option>';
    }
    echo '</select>';
}

function edit_field( $key, $field ) {
    $kind = $field['kind'];
    $value = $field['value'] ?? '';
    $id = 'tc' . substr( md5( $key ), 0, 12 );
    echo '<div class="tc-field" data-key="' . esc_attr( $key ) . '" data-kind="' . esc_attr( $kind ) . '">';
    echo '<label for="' . $id . '">' . esc_html( $field['label'] ) . '</label>';
    if ( 'image' === $kind ) {
        edit_image( $value );
    } elseif ( 'rich' === $kind ) {
        wp_editor( $value, $id, array(
            'media_buttons' => true, 'quicktags' => false, 'teeny' => true, 'textarea_rows' => 10,
            'tinymce' => array( 'toolbar1' => 'formatselect,bold,italic,bullist,numlist,link,unlink,undo,redo' ),
        ) );
    } elseif ( 'textarea' === $kind ) {
        echo '<textarea id="' . $id . '" rows="3">' . esc_textarea( $value ) . '</textarea>';
    } elseif ( 'select' === $kind ) {
        edit_select( $field['choices'], $value, $field['empty'] ?? null );
    } else {
        $type = in_array( $kind, array( 'number', 'email' ), true ) ? $kind : 'text';
        echo '<input id="' . $id . '" type="' . $type . '" value="' . esc_attr( $value ) . '"';
        if ( 'number' === $kind ) {
            echo ' required step="1" min="' . (int) ( $field['min'] ?? 0 ) . '" max="' . (int) ( $field['max'] ?? 2147483647 ) . '"';
        }
        echo '>';
    }
    echo '</div>';
}

function edit_record( $post ) {
    $record = record_for( $post );
    $key = $record['slug'];
    $product = 'product' === $record['type'];
    $seeded = isset( seeds()['records'][ $key ] );
    wp_nonce_field( 'tc_edit_' . $post->ID, '_tc_nonce', false );
    echo '<input type="hidden" id="tc-payload" name="tc_payload">';
    echo '<input type="hidden" name="tc_schema" value="' . FIELD_SCHEMA . '">';
    review_fields( $post, $record );
    echo '<noscript>请启用 JavaScript 后编辑网站内容。</noscript>';
    echo '<div id="tc-editor"><div class="tc-heading">';
    if ( $key ) {
        echo '<span>' . esc_html( '@home' === $key || '@global' === $key ? '/' : '/' . $key . '/' ) . '</span>' . record_link( $post );
    } else {
        echo '<span>先填写名称并保存草稿，即可预览。首次保存时自动生成固定网址。</span>';
    }
    echo '</div><input id="tc-filter" type="search" aria-label="筛选内容" placeholder="按分组、字段名称或原文搜索">';
    if ( $seeded ) {
        echo '<div class="tc-reset"><input type="hidden" name="tc_reset" disabled value="' . esc_attr( wp_create_nonce( 'tc_restore_' . $post->ID ) ) . '">';
        echo '<button type="button" class="button-link" id="tc-reset">恢复原始内容</button>';
        echo '<span hidden>点击保存后将恢复安装包中的原始内容。发布状态和网址保持不变。</span></div>';
    }
    $groups = array();
    $basic = array(
        'group' => array( 'select', '目录分类', 'choices' => seeds()['groups'] ),
        'sort' => array( 'number', '排序（数字越小越靠前）', 'min' => -999999, 'max' => 999999 ),
        'subtitle' => array( 'text', '副标题' ),
        'summary' => array( 'textarea', '简介' ),
        'cover' => array( 'image', $product ? '目录封面' : '页面主图 / 分享图片' ),
        'body' => array( 'rich', '正文' ),
    );
    if ( $product && ! $seeded ) {
        $basic['model'] = array( 'select', '3D 模型', 'choices' => seeds()['models'], 'empty' => '仅展示图片' );
    }
    foreach ( $basic as $id => $config ) {
        if ( ! array_key_exists( $id, $record ) || ( 'group' === $id && ! $product ) ) {
            continue;
        }
        $groups['基本资料'][ $id ] = array( 'kind' => $config[0], 'label' => $config[1], 'value' => $record[ $id ] ) + $config;
    }
    if ( $product ) {
        $groups['产品相册']['gallery'] = array();
        $groups['相关推荐']['related'] = array();
    }
    foreach ( $record['fields'] ?? array() as $id => $field ) {
        $groups[ $field['group'] ][ 'fields.' . $id ] = $field;
    }
    foreach ( array( 'title' => '搜索标题', 'description' => '搜索描述' ) as $id => $label ) {
        if ( isset( $record[ $id ] ) ) {
            $groups['搜索与分享（SEO）'][ $id ] = array( 'kind' => 'title' === $id ? 'text' : 'textarea', 'label' => $label, 'value' => $record[ $id ] );
        }
    }
    foreach ( $groups as $title => $fields ) {
        echo '<details class="tc-group"' . ( $title === array_key_first( $groups ) ? ' open' : '' ) . '><summary>' . esc_html( $title ) . '</summary>';
        foreach ( $fields as $id => $field ) {
            if ( 'gallery' === $id ) {
                $min = $seeded ? 2 : 0;
                echo '<div class="tc-field" data-key="gallery" data-kind="gallery" data-min="' . $min . '">';
                if ( $seeded ) {
                    echo '<p>请至少保留两张图片。更换图片不会更改 3D 模型和旋转动画。</p>';
                }
                echo '<div class="tc-photos">';
                foreach ( $record['gallery'] as $photo ) {
                    edit_photo( $photo );
                }
                echo '</div><template>';
                edit_photo( array( 'src' => '', 'title' => '' ) );
                echo '</template><button type="button" class="button" data-action="add">添加图片</button></div>';
            } elseif ( 'related' === $id ) {
                $choices = array();
                foreach ( published_records() as $slug => $row ) {
                    if ( 'product' === $row['type'] && $slug !== $key ) {
                        $choices[ $slug ] = $row['name'];
                    }
                }
                echo '<div class="tc-field" data-key="related" data-kind="related"><p>按展示顺序选择最多五款产品。' .
                    ( $seeded ? '' : '新增产品留空时自动优先显示同类产品。' ) . '</p>';
                for ( $i = 0; $i < 5; $i++ ) {
                    edit_select( $choices, $record['related'][ $i ] ?? '', '不显示' );
                }
                echo '</div>';
            } else {
                edit_field( $id, $field );
            }
        }
        echo '</details>';
    }
    echo '</div>';
}

function invalid( $message ) {
    wp_die( esc_html( $message ), 'TinCaviar', array( 'response' => 400, 'back_link' => true ) );
}

function clean_address( $value, $image = false ) {
    $value = trim( $value );
    if ( '' === $value ) {
        return '';
    }
    if ( preg_match( '~^@@ASSETS@@/([a-zA-Z0-9_-]+/)*[a-zA-Z0-9_.-]+\.(?:png|webp|jpg|svg)$~D', $value ) ) {
        return $value;
    }
    $protocols = $image ? array( 'https', 'http' ) : array( 'https', 'http', 'tel', 'mailto' );
    if ( preg_match( '~^/(?!/)|^#|^https?://~i', $value ) || ( ! $image && preg_match( '~^(tel|mailto):~i', $value ) ) ) {
        $url = esc_url_raw( $value, $protocols );
        if ( $url ) {
            return $url;
        }
    }
    invalid( '图片或链接地址无效。请使用媒体库、完整网址或以 / 开头的站内链接。' );
}

function clean_value( $value, $field ) {
    if ( ! is_scalar( $value ) ) {
        invalid( '字段格式有误，请重新填写。' );
    }
    $value = (string) $value;
    switch ( $field['kind'] ) {
        case 'phone':
            $digits = preg_replace( '/\D/', '', $value );
            if ( ! preg_match( '/^[0-9]{6,15}$/', $digits ) ) {
                invalid( '请填写带国际区号的完整电话号码。' );
            }
            return sanitize_text_field( $value );
        case 'email':
            if ( ! is_email( $value ) ) {
                invalid( '请输入有效的电子邮箱。' );
            }
            return sanitize_email( $value );
        case 'image':
        case 'url':
            return clean_address( $value, 'image' === $field['kind'] );
        case 'number':
            $min = (int) ( $field['min'] ?? 0 );
            $max = (int) ( $field['max'] ?? 2147483647 );
            if ( false === filter_var( $value, FILTER_VALIDATE_INT ) || $value < $min || $value > $max ) {
                invalid( '请输入 ' . $min . ' 到 ' . $max . ' 范围内的整数。' );
            }
            return (int) $value;
        case 'rich':
            return wp_kses_post( $value );
        case 'textarea':
            return sanitize_textarea_field( $value );
        default:
            return sanitize_text_field( $value );
    }
}

function clean_gallery( $photos, $seeded ) {
    if ( ! is_array( $photos ) || ( $seeded && count( $photos ) < 2 ) ) {
        invalid( '已有产品的相册至少需要两张图片。' );
    }
    $gallery = array();
    foreach ( $photos as $photo ) {
        if ( ! is_array( $photo ) || empty( $photo['src'] ) || ! is_string( $photo['src'] ) ) {
            invalid( '相册含有无效图片，请重新选择。' );
        }
        $entry = array( 'src' => clean_address( $photo['src'], true ) );
        foreach ( array( 'title', 'caption', 'alt' ) as $key ) {
            if ( isset( $photo[ $key ] ) ) {
                $entry[ $key ] = sanitize_text_field( $photo[ $key ] );
            }
        }
        $gallery[] = $entry;
    }
    return $gallery;
}

function edited_values( $post, $input ) {
    $defaults = record_defaults( $post );
    $seeded = isset( seeds()['records'][ $defaults['slug'] ] );
    $values = stored_values( $post );
    $kinds = array(
        'title' => 'text', 'description' => 'textarea', 'subtitle' => 'text',
        'summary' => 'textarea', 'cover' => 'image', 'body' => 'rich', 'sort' => 'number',
    );
    foreach ( $input as $key => $value ) {
        if ( 0 === strpos( $key, 'fields.' ) ) {
            $id = substr( $key, 7 );
            $field = $defaults['fields'][ $id ] ?? null;
            if ( $field ) {
                $clean = clean_value( $value, $field );
                if ( $clean === $field['value'] ) {
                    unset( $values['fields'][ $id ] );
                } else {
                    $values['fields'][ $id ] = $clean;
                }
            }
            continue;
        }
        if ( ! array_key_exists( $key, $defaults ) ) {
            continue;
        }
        if ( isset( $kinds[ $key ] ) ) {
            $clean = clean_value( $value, array( 'kind' => $kinds[ $key ], 'min' => -999999, 'max' => 999999 ) );
        } elseif ( 'product' === $defaults['type'] && 'gallery' === $key ) {
            $clean = clean_gallery( $value, $seeded );
        } elseif ( 'product' === $defaults['type'] && 'related' === $key && is_array( $value ) ) {
            $clean = array();
            $published = published_records();
            foreach ( $value as $slug ) {
                if ( is_string( $slug ) && $slug !== $defaults['slug'] && 'product' === ( $published[ $slug ]['type'] ?? '' ) ) {
                    $clean[] = $slug;
                }
            }
            $clean = array_slice( array_values( array_unique( $clean ) ), 0, 5 );
        } elseif ( 'product' === $defaults['type'] && 'group' === $key && is_string( $value ) && isset( seeds()['groups'][ $value ] ) ) {
            $clean = $value;
        } elseif ( ! $seeded && 'model' === $key && is_string( $value ) && ( '' === $value || isset( seeds()['models'][ $value ] ) ) ) {
            $clean = $value;
        } else {
            continue;
        }
        if ( $defaults[ $key ] === $clean ) {
            unset( $values[ $key ] );
        } else {
            $values[ $key ] = $clean;
        }
    }
    $values = resolve_review( $values, $defaults, $input );
    if ( empty( $values['fields'] ) ) {
        unset( $values['fields'] );
    }
    return $values;
}

// Check all fields before WordPress changes publication status or title.
// The editor sends one JSON field so long pages do not hit max_input_vars.
add_filter( 'wp_insert_post_data', static function ( $data, $args ) {
    $type = $data['post_type'];
    if ( ! isset( TYPES[ $type ] ) || 'auto-draft' === $data['post_status'] ) {
        return $data;
    }
    if ( 'tc_settings' === $type ) {
        $data['post_status'] = 'publish';
        $data['post_title'] = wp_slash( seeds()['records']['@global']['name'] );
    }
    $id = (int) ( $args['ID'] ?? 0 );
    if ( ! $id || ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) ||
         'editpost' !== ( $_POST['action'] ?? '' ) || (int) ( $_POST['post_ID'] ?? 0 ) !== $id ) {
        return $data;
    }
    if ( ! current_user_can( 'edit_post', $id ) || ! isset( $_POST['_tc_nonce'] ) ||
         ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['_tc_nonce'] ) ), 'tc_edit_' . $id ) ) {
        invalid( '编辑授权已过期，请重新打开页面。' );
    }
    if ( FIELD_SCHEMA !== (int) ( $_POST['tc_schema'] ?? 0 ) || get_option( 'tc_migration_retry' ) ||
        (int) get_option( 'tc_field_schema' ) !== FIELD_SCHEMA ) {
        invalid( '网站内容正在升级。请保留当前输入，联系管理员完成迁移后重新打开编辑页。' );
    }
    $post = get_post( $id );
    if ( isset( $_POST['tc_reset'] ) ) {
        $slug = get_post_meta( $id, '_tc_key', true );
        if ( ! isset( seeds()['records'][ $slug ] ) ||
            ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['tc_reset'] ) ), 'tc_restore_' . $id ) ) {
            invalid( '无法恢复此记录，请重新打开页面。' );
        }
        $data['post_title'] = wp_slash( seeds()['records'][ $slug ]['name'] );
        $data['post_status'] = $post->post_status;
        $data['post_name'] = $post->post_name;
        $values = array();
    } else {
        $input = json_decode( wp_unslash( $_POST['tc_payload'] ?? '' ), true );
        if ( ! is_array( $input ) ) {
            invalid( '编辑数据不完整，请确认浏览器已启用 JavaScript。' );
        }
        $data['post_title'] = wp_slash( sanitize_text_field( wp_unslash( $data['post_title'] ) ) );
        if ( '' === trim( $data['post_title'] ) ) {
            invalid( '请填写名称。' );
        }
        $values = edited_values( $post, $input );
    }
    add_action( 'save_post_' . $type, static function ( $saved_id ) use ( $id, $values ) {
        if ( $id === $saved_id ) {
            update_post_meta( $id, '_tc_values', wp_slash( $values ) );
            note_review( $id, get_post_meta( $id, '_tc_values', true ) );
        }
    } );
    return $data;
}, 10, 2 );

add_action( 'admin_notices', static function () {
    if ( (int) get_option( 'tc_field_schema' ) > FIELD_SCHEMA && current_user_can( 'manage_options' ) ) {
        echo '<div class="notice notice-error"><p>TinCaviar 数据来自更新版本，已暂停保存。请安装对应版本的插件。</p></div>';
    }
    if ( get_option( 'tc_migration_retry' ) && current_user_can( 'manage_options' ) ) {
        echo '<div class="notice notice-error"><p>TinCaviar 未完成旧内容备份或转换，已暂停保存。请检查数据库，重新打开后台即可重试。</p></div>';
    }
    $links = array();
    foreach ( get_option( 'tc_field_reviews', array() ) as $id => $count ) {
        if ( current_user_can( 'edit_post', $id ) && 'trash' !== get_post_status( $id ) && get_edit_post_link( $id ) ) {
            $links[] = '<a href="' . esc_url( get_edit_post_link( $id ) ) . '">' . esc_html( get_the_title( $id ) ) . ' (' . (int) $count . ')</a>';
        }
    }
    if ( $links ) {
        echo '<div class="notice notice-warning"><p>TinCaviar 已备份旧内容。以下记录有待核对的文字或图片，请打开对应编辑页选择位置。</p><p>' . implode( ' · ', $links ) . '</p></div>';
    }
} );

function review_choices( $slug, $entry ) {
    $fields = seeds()['records'][ $slug ]['fields'];
    $choices = array();
    foreach ( $entry['targets'] as $id ) {
        if ( isset( $fields[ $id ] ) ) {
            $field = $fields[ $id ];
            $choices[ $id ] = $field['group'] . ' · ' . $field['label'] . ' · ' . $field['value'];
        }
    }
    return $choices;
}

function review_fields( $post, $record ) {
    $pending = stored_values( $post )['pending'] ?? array();
    if ( ! $pending ) {
        return;
    }
    echo '<div class="notice notice-warning inline"><h3>旧版内容待核对</h3>';
    echo '<p>旧版本调整过版面，以下内容尚未放回前台。选择位置并保存，或复制到下方合适的字段。已移除的位置可保留在备份中。</p>';
    foreach ( $pending as $key => $entry ) {
        $original = legacy_fields()['retired'][ $record['slug'] ][ $key ] ?? null;
        $label = $original ? $original[1] . ' · ' . $original[2] . ' · ' . $original[3] : $key;
        echo '<p><strong>' . esc_html( $label ) . '</strong><br><code style="overflow-wrap:anywhere">' . esc_html( $entry['value'] ) . '</code></p>';
        echo '<p><select aria-label="选择旧内容位置" style="max-width:100%" name="tc_review[' . esc_attr( $key ) . ']"><option value="">稍后核对</option>';
        foreach ( review_choices( $record['slug'], $entry ) as $id => $title ) {
            echo '<option value="' . esc_attr( $id ) . '">' . esc_html( $title ) . '</option>';
        }
        echo '<option value="archive">仅保留在备份中</option></select></p>';
    }
    echo '</div>';
}

function resolve_review( $values, $defaults, $input ) {
    foreach ( $values['pending'] ?? array() as $key => $entry ) {
        $target = $_POST['tc_review'][ $key ] ?? '';
        if ( '' === $target ) {
            continue;
        }
        if ( 'archive' !== $target ) {
            $choices = review_choices( $defaults['slug'], $entry );
            if ( ! is_string( $target ) || ! isset( $choices[ $target ] ) ||
                isset( $input[ 'fields.' . $target ] ) || isset( $values['fields'][ $target ] ) ) {
                invalid( '所选位置无效或已有修改。请返回，先核对两份内容，避免覆盖。' );
            }
            $values['fields'][ $target ] = clean_value( $entry['value'], $defaults['fields'][ $target ] );
        }
        $values['archived'][ $key ] = $entry;
        unset( $values['pending'][ $key ] );
    }
    if ( empty( $values['pending'] ) ) {
        unset( $values['pending'] );
    }
    return $values;
}
