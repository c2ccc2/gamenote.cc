const local = ['localhost','127.0.0.1'].includes(location.hostname)
const config = local
  ? { endpoint: 'http://127.0.0.1:8090/api/feedback', siteKey: '8e479838ba7c4808b7c26b67cca017ee' }
  : { endpoint: 'https://api.gamenote.cc/api/feedback', siteKey: '158ca63a5919169c2202e993b6f4e2b9' }

const bar = document.querySelector('.classic-language-switch, [data-guide-feedback]')
const archive = bar?.hasAttribute("data-guide-request")
const bloodstained = /^\/(?:en\/)?games\/bloodstained-ritual-of-the-night(?:\.html|\/|$)/.test(location.pathname)
if (bar && !document.querySelector('#guide-feedback')) {
  if (config.endpoint && config.siteKey) mount()
  else if (bloodstained) {
    const link = document.createElement('a')
    const en = document.documentElement.lang.startsWith('en')
    link.className = 'guide-feedback-open'
    link.href = '/contact.html'
    link.textContent = en ? 'Feedback' : '反馈'
    bar.prepend(link)
  }
}

function mount() {
  const en = document.documentElement.lang.startsWith('en')
  const t = (zh, english) => en ? english : zh
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'guide-feedback-open'
  button.setAttribute('aria-haspopup','dialog')
  button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16v13H9l-5 4zM8 9h8M8 13h5"/></svg>' + t('反馈','Feedback')
  if (archive) { button.textContent = t('申请新增攻略','Request a new guide') }
  bar.prepend(button)
  const dialog = document.createElement('dialog')
  dialog.id = 'guide-feedback'
  dialog.setAttribute('aria-labelledby','feedback-title')
  dialog.setAttribute('data-pagefind-ignore','')
  dialog.innerHTML = `
    <form>
      <div class="gf-head"><strong id="feedback-title">${(archive ? t('申请新增攻略','Request a new guide') : t('攻略反馈','Guide feedback'))}</strong>
        <button type="button" aria-label="${t('关闭','Close')}">×</button></div>
      <div class="gf-page"></div>
      <fieldset><legend>${t('反馈类型','Feedback type')}</legend>
        <label><input type="radio" name="kind" value="error" ${archive ? '' : 'checked'}>${t('页面纠错','Correction')}</label>
        <label><input type="radio" name="kind" value="request" ${archive ? 'checked' : ''}>${t('攻略求助','Guide request')}</label>
        <label><input type="radio" name="kind" value="idea">${t('意见建议','Suggestion')}</label>
      </fieldset>
      <label for="gf-text">${t('详细说明','Details')}</label>
      <textarea id="gf-text" required rows="5"></textarea>
      <div class="gf-info"><span>${t('请勿在正文填写个人信息','Avoid personal information in the message')}</span><span id="gf-count"></span></div>
      <label for="gf-contact">${t('联系方式（选填）','Contact (optional)')}</label>
      <input id="gf-contact" type="text" maxlength="200" autocomplete="off" placeholder="${t('邮箱、QQ 或其他联系方式','Email or other contact details')}">
      <p role="status"></p>
      <button type="submit">${t('提交反馈','Submit feedback')}</button>
    </form>`
  document.body.append(dialog)
  const find = s => dialog.querySelector(s)
  const form = find('form'), input = find('textarea'), send = find('[type=submit]'), status = find('p')
  find('.gf-page').textContent = document.title
  const hints = {
    error: t('哪一段有误？请写出原文和建议的修改。','Which passage needs correcting? What should it say?'),
    request: archive ? t('请填写游戏名称，以及希望新增的攻略内容。','Enter the game name and the guide content you would like.') : t('想查什么内容？可以写下关卡、物品或任务名称。','What would you like to find? Include the area, item or quest.'),
    idea: t('你希望这篇攻略有哪些改进？','How could we improve this guide?')
  }
  function update() {
    input.placeholder = hints[form.elements.kind.value]
    find('#gf-count').textContent = Array.from(input.value.trim()).length + ' / 1000'
    status.textContent = ''
  }
  update()
  form.oninput = update
  button.onclick = () => dialog.showModal()
  find('[type=button]').onclick = () => dialog.close()
  form.onsubmit = async event => {
    event.preventDefault()
    if (send.disabled) return
    const message = input.value.trim(), size = Array.from(message).length
    if (size < 5 || size > 1000) {
      status.textContent = t('请输入 5～1000 个字符。','Enter 5–1000 characters.')
      input.focus()
      return
    }
    send.disabled = input.disabled = find('#gf-contact').disabled = find('fieldset').disabled = true
    status.textContent = t('正在提交…','Sending…')
    try {
      const res = await fetch(config.endpoint, {
        method:'POST', credentials:'omit', redirect:'error', signal:AbortSignal.timeout(12000),
        headers:{'Content-Type':'application/json','X-Site-Key':config.siteKey},
        body:JSON.stringify({kind:form.elements.kind.value, page:location.pathname, message, contact:find("#gf-contact").value.trim()})
      })
      if (res.status === 201 && (await res.json()).ok) {
        form.reset()
        update()
        status.textContent = t('反馈已收到，谢谢！','Thank you! Your feedback was received.')
        return
      }
      const errors = {
        400:t('请检查反馈内容。','Please check your feedback.'),
        403:t('当前页面未获提交授权。','This page is not authorized to submit feedback.'),
        409:t('已收到相同反馈，无需重复提交。','We already received this feedback.'),
        429:t('提交过于频繁，请稍后再试。','Too many submissions. Please try later.'),
        503:t('反馈服务暂不可用，请稍后再试。','Feedback is temporarily unavailable.')
      }
      status.textContent = errors[res.status] || t('提交失败，请稍后重试。','Submission failed. Please retry later.')
    } catch {
      status.textContent = t('未能确认提交结果，请检查网络后重试。','Could not confirm submission. Check your connection and retry.')
    } finally {
      send.disabled = input.disabled = find('#gf-contact').disabled = find('fieldset').disabled = false
    }
  }
}


