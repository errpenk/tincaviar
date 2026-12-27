(() => {
  const panel = document.getElementById('tc-editor')
  if (!panel) return
  const form = panel.closest('form')
  const payload = document.getElementById('tc-payload')
  const groups = [...panel.querySelectorAll('.tc-group')]
  const fields = [...panel.querySelectorAll('.tc-field')]
  const gallery = panel.querySelector('.tc-photos')

  // Track only actual edits. In particular, TinyMCE can normalize unchanged HTML.
  function value(field) {
    switch (field.dataset.kind) {
      case 'image': return field.querySelector('[data-src]').value
      case 'rich': {
        const input = field.querySelector('textarea')
        const editor = window.tinymce?.get(input.id)
        return editor?.initialized ? editor.getContent() : input.value
      }
      case 'gallery':
        return [...gallery.children].map(photo => {
          const image = { src: photo.querySelector('[data-src]').value }
          for (const input of photo.querySelectorAll('[data-photo]')) image[input.dataset.photo] = input.value
          return image
        })
      case 'related':
        return [...field.querySelectorAll('select')].map(select => select.value).filter(Boolean)
      default:
        return field.querySelector('input, textarea, select').value
    }
  }
  const initial = new Map()
  for (const field of fields) initial.set(field, value(field))
  // TinyMCE resets isDirty() when it syncs the textarea during form submit.
  // Compare against the initialized editor, including any markup it normalized.
  window.jQuery(document).on('tinymce-editor-init', (_, editor) => {
    const field = document.getElementById(editor.id)?.closest('#tc-editor .tc-field')
    if (field) initial.set(field, editor.getContent())
  })
  function serialize() {
    const changes = {}
    for (const field of fields) {
      const current = value(field)
      if (JSON.stringify(current) !== JSON.stringify(initial.get(field))) changes[field.dataset.key] = current
    }
    payload.value = JSON.stringify(changes)
  }
  form.addEventListener('submit', serialize, true)
  form.addEventListener('formdata', e => {
    serialize()
    e.formData.set(payload.name, payload.value)
  })
  // Reveal any collapsed invalid input before the browser tries to focus it.
  form.addEventListener('invalid', event => {
    const group = event.target.closest('.tc-group')
    if (!group) return
    const filter = document.getElementById('tc-filter')
    filter.value = ''
    filter.dispatchEvent(new Event('input'))
    group.open = true
  }, true)

  const search = document.getElementById('tc-filter')
  const reset = document.getElementById('tc-reset')
  reset?.addEventListener('click', () => {
    const token = panel.querySelector('[name=tc_reset]')
    const restoring = token.disabled
    if (restoring && !window.confirm('要恢复当前记录吗？保存后，本条记录的名称、文字、链接、图片、相册和所有其他设置将还原为当前安装包的版本。之前的自定义修改无法撤销。网址、发布状态、媒体库和其他记录不会改变。')) return
    token.disabled = !restoring
    reset.textContent = restoring ? '取消恢复' : '恢复原始内容'
    panel.querySelector('.tc-reset span').hidden = !restoring
    const title = document.getElementById('title')
    if (title) title.readOnly = restoring
    // Keep unsaved work intact if the editor cancels before saving.
    search.hidden = restoring
    form.noValidate = restoring
    for (const group of groups) group.hidden = restoring
    if (!restoring) search.dispatchEvent(new Event('input'))
  })
  const originallyOpen = groups.map(group => group.open)
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase()
    groups.forEach((group, i) => {
      const all = !term || group.querySelector('summary').textContent.toLowerCase().includes(term)
      const rows = [...group.querySelectorAll('.tc-field')]
      for (const row of rows) {
        const inputs = [...row.querySelectorAll('input, textarea, select')].map(input => input.value)
        row.hidden = !all && ![row.textContent, ...inputs].join(' ').toLowerCase().includes(term)
      }
      group.hidden = rows.every(row => row.hidden)
      group.open = term ? !group.hidden : originallyOpen[i]
    })
  })

  function photoControls() {
    if (!gallery) return
    const minimum = Number(gallery.parentElement.dataset.min)
    for (const photo of gallery.children) {
      photo.querySelector('[data-action=up]').disabled = !photo.previousElementSibling
      photo.querySelector('[data-action=down]').disabled = !photo.nextElementSibling
      photo.querySelector('[data-action=remove]').disabled = gallery.children.length <= minimum
    }
  }
  function choose(target) {
    const picker = wp.media({
      title: '选择图片', library: { type: 'image' },
      button: { text: target ? '更换图片' : '添加到相册' }, multiple: !target
    })
    picker.on('select', () => {
      for (const item of picker.state().get('selection').toJSON()) {
        let control = target
        if (!control) {
          const fragment = gallery.parentElement.querySelector('template').content.cloneNode(true)
          control = fragment.querySelector('.tc-image')
          for (const input of fragment.querySelectorAll('[data-photo]')) input.value = item[input.dataset.photo] || ''
          gallery.append(fragment)
        }
        control.querySelector('[data-src]').value = item.url
        const thumb = control.querySelector('img')
        thumb.src = item.sizes?.medium?.url || item.url
        thumb.hidden = false
      }
      photoControls()
    })
    picker.open()
  }
  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-action]')
    if (!button || button.disabled) return
    const photo = button.closest('.tc-photo')
    switch (button.dataset.action) {
      case 'image': return choose(button.closest('.tc-image'))
      case 'add': return choose()
      case 'up': photo.previousElementSibling?.before(photo); break
      case 'down': photo.nextElementSibling?.after(photo); break
      case 'remove': photo.remove(); break
    }
    photoControls()
  })
  photoControls()
})()
