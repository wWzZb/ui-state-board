const app = document.getElementById("app");
const modalByState = {
  "binding-code": bindingDialog,
  "exchange-code": exchangeDialog,
  confirmation: confirmationDialog,
  "order-qr": orderDialog,
};
const states = ["phone", ...Object.keys(modalByState), "success"];
const phoneNumber = "138****0000";

const rules = [
  "本活动为畅由平台中国移动用户专属活动，需用客户中国移动AI豆兑换为畅由分进行后续兑换，请务必留意；",
  "畅由新用户首次将中国移动AI豆兑换为畅由积分时，需要用户将个人中国移动AI豆账户与畅由账户绑定，畅由积分包含多种积分源，支持多种积分兑入聚合兑换；",
  "本活动为畅由积分兑换活动，仅限畅由用户参与；",
  "本活动商品为[打车券包+充电券包]（打车券包为赠送），打车券包有效期30天，充电券包有效期7天，请及时使用；",
  "商品为直充到账形式，兑换后使用兑换手机号登录平台查询权益：打车券包（打车-我的-我的卡券）；",
  "充电券包（微信-我-卡包-券和礼品卡）",
  "客服电话：400-838-5529。",
];
const rewards = [
  { key: "charging", title: "10元充电券包" },
  { key: "discount", title: "10元满减券包" },
  { key: "ride", title: "加赠50元高德打车券包" },
];

function hero(isResult) {
  return `
    <header id="hero" class="hero">
      <h1 id="brand-title" class="brand-title"><span id="brand-title-text">畅由积分兑换</span></h1>
      <p id="product-title" class="product-title">充电券包</p>
      ${isResult ? "" : `
        <a id="support-link" class="support-link" href="tel:4008385529">
          <span id="support-icon" class="support-icon" aria-hidden="true"><span id="headset" class="headset"></span></span>
          <span id="support-text">客服</span>
        </a>`}
    </header>`;
}

function button(id, text, next, type = "submit") {
  return `<button id="${id}" class="primary-button" type="${type}" data-next="${next}">${text}</button>`;
}

function phonePage(showModal) {
  return `
    <section id="page" class="page page--phone" ${showModal ? "inert" : ""}>
      ${hero(false)}
      <section id="offer" class="offer">
        <p id="offer-gift" class="offer-gift">加赠50元高德打车券包</p>
        <div id="offer-ticket" class="offer-ticket">
          <div id="offer-value" class="offer-value">
            <span id="offer-value-label">预计可省</span>
            <strong id="offer-price"><small id="offer-currency">¥</small>1-20</strong>
          </div>
          <strong id="offer-name" class="offer-name">充电券包</strong>
        </div>
        <p id="offer-note" class="offer-note">微信支付自动抵扣</p>
      </section>
      <form id="phone-form" class="phone-form">
        <input id="phone-input" class="text-input" type="tel" inputmode="numeric" autocomplete="tel-national"
          aria-label="请输入手机号" placeholder="请输入手机号" maxlength="11" pattern="[0-9]{11}"
          ${showModal ? `value="${phoneNumber}"` : "required"}>
        ${button("bind-button", "绑定中国移动手机号码", "binding-code")}
        <p id="phone-helper" class="phone-helper">中国移动用户可通过该活动将中国移动AI豆兑换为畅由积分</p>
        <label id="agreement" class="agreement">
          <input id="agreement-checkbox" type="checkbox" required ${showModal ? "checked" : ""}>
          <span id="agreement-text">我已阅读并同意《活动规则》以及《隐私协议-积分》</span>
        </label>
      </form>
      <section id="rules" class="rules" aria-labelledby="rules-heading">
        <h2 id="rules-heading">温馨提示：</h2>
        <ol id="rule-list">${rules.map((rule, index) => `<li id="rule-${index + 1}">${rule}</li>`).join("")}</ol>
      </section>
    </section>`;
}

function rewardList() {
  return `
    <ul id="reward-list" class="reward-list">
      ${rewards.map(({ key, title }) => `
        <li id="reward-${key}" class="reward reward--${key}">
          <span id="reward-${key}-icon-slot" class="reward-icon-slot" aria-hidden="true">
            <span id="reward-${key}-icon" class="reward-icon ${key === "ride" ? "ride-icon" : "packet-icon"}"></span>
          </span>
          <span id="reward-${key}-title" class="reward-title">${title}</span>
        </li>`).join("")}
    </ul>`;
}

function rewardHeading() {
  return '<h2 id="reward-heading" class="reward-heading"><span id="reward-heading-text">兑换内容</span></h2>';
}

function successPage(showModal) {
  return `
    <section id="page" class="page page--success" ${showModal ? "inert" : ""}>
      ${hero(true)}
      <p id="success-banner" class="success-banner">
        <strong id="success-banner-text">兑换成功！</strong>
      </p>
      <section id="receipt" class="receipt surface" aria-labelledby="reward-heading">
        ${rewardHeading()}
        <p id="receipt-summary" class="receipt-summary">您使用2400中国移动AI豆兑换：</p>
        ${rewardList()}
        <div id="receipt-details" class="receipt-details">
          <p id="receipt-time">兑换时间：<time id="receipt-datetime" datetime="2026-11-27T10:28:35+08:00">2026-11-27 10:28:35</time></p>
          <p id="receipt-phone">兑换号码：<span id="receipt-phone-value">${phoneNumber}</span></p>
        </div>
      </section>
      <footer id="receipt-footer" class="receipt-footer">
        <p id="receipt-tip">温馨提示：券在微信卡包，支付时自动抵扣，无需在券包操作。</p>
        <p id="receipt-contact">客服电话：<a id="receipt-service" href="tel:4008385529">4008385529</a></p>
      </footer>
    </section>`;
}

function dialog(content, label, variant = "") {
  return `
    <div id="overlay" class="overlay">
      <section id="dialog" class="dialog surface ${variant}" role="dialog" aria-modal="true" aria-labelledby="${label}">
        ${content}
      </section>
    </div>`;
}

function codeInput(placeholder, resend) {
  return `
    <div id="code-row" class="code-row">
      <input id="code-input" class="text-input" type="text" inputmode="numeric" autocomplete="one-time-code"
        aria-label="${placeholder}" placeholder="${placeholder}" maxlength="6" pattern="[0-9]{6}" required>
      <button id="resend-code" class="resend-code" type="button" disabled>${resend}</button>
    </div>`;
}

function bindingDialog() {
  return dialog(`
    <h2 id="binding-heading" class="dialog-heading">积分兑换</h2>
    <div id="binding-intro" class="binding-intro">
      <p id="binding-message">您的手机号正在绑定畅由平台</p>
      <p id="binding-phone">验证码已发送至：<strong id="binding-phone-value">${phoneNumber}</strong></p>
    </div>
    <form id="binding-form" class="code-form">
      ${codeInput("短信验证码", "55秒后重新获取")}
      ${button("receive-button", "立即领取", "exchange-code")}
    </form>
    <p id="binding-helper" class="dialog-helper">中国移动用户可用中国移动AI豆兑换为畅由</p>
  `, "binding-heading", "dialog--binding");
}

function exchangeDialog() {
  return dialog(`
    <h2 id="exchange-heading" class="dialog-heading">您当前正在使用</h2>
    <p id="exchange-rate" class="exchange-rate">
      <strong id="exchange-from">移动AI豆:<span id="exchange-beans">2400</span></strong>
      <span id="exchange-for">换</span>
      <strong id="exchange-to">畅由积分:<span id="exchange-points">2000</span></strong>
    </p>
    ${rewardHeading()}
    ${rewardList()}
    <form id="exchange-form" class="code-form">
      <p id="balance" class="balance">当前中国移动AI豆：2459</p>
      <p id="exchange-phone" class="exchange-phone">验证码将发送至：<strong id="exchange-phone-value">${phoneNumber}</strong></p>
      ${codeInput("请输入验证码", "60s后重发")}
      ${button("exchange-button", "确认兑换", "confirmation")}
    </form>
  `, "exchange-heading", "dialog--exchange");
}

function confirmationDialog() {
  return dialog(`
    <div id="steps" class="steps">
      <div id="step-beans" class="step">
        <span id="step-beans-dot" class="step-dot" aria-hidden="true"></span>
        <span id="step-beans-arrow" class="step-arrow">兑入</span>
        <p id="step-beans-label" class="step-label">中国移动AI豆</p>
        <strong id="step-beans-value">2400个</strong>
      </div>
      <div id="step-points" class="step">
        <span id="step-points-dot" class="step-dot" aria-hidden="true"></span>
        <span id="step-points-arrow" class="step-arrow">兑换</span>
        <p id="step-points-label" class="step-label">畅由积分</p>
        <strong id="step-points-value">2000积分</strong>
      </div>
      <div id="step-success" class="step">
        <span id="step-success-dot" class="step-dot" aria-hidden="true"></span>
        <p id="step-success-label" class="step-label">兑换成功</p>
        <strong id="step-success-value">20元充电券包</strong>
      </div>
    </div>
    <p id="confirmation-message" class="confirmation-message">
      <span id="confirm-beans-line">您是否确认将<strong id="confirm-beans">2400中国移动AI豆</strong></span>
      <span id="confirm-points-line">兑换成<strong id="confirm-points">2000畅由积分</strong></span>
      <span id="confirm-reward-line">并使用畅由积分兑换所选商品</span>
    </p>
    ${button("confirm-button", "确认兑换", "order-qr", "button")}
  `, "confirmation-message");
}

function orderDialog() {
  return dialog(`
    <h2 id="qr-heading" class="dialog-heading">扫码关注公众号查看订单</h2>
    <div id="order-qr" class="order-qr" role="img" aria-label="公众号二维码">
      <img id="order-qr-reference" class="order-qr-image" src="assets/order-qr.png" alt="" width="286" height="286">
    </div>
    <p id="qr-delivered" class="qr-delivered">优惠券已发放至您的微信卡包</p>
    ${button("qr-close-button", "我知道了", "success", "button")}
  `, "qr-heading", "dialog--order");
}

function render() {
  const requested = new URLSearchParams(window.location.search).get("state");
  const state = states.includes(requested) ? requested : "phone";
  const modal = modalByState[state];
  const isResult = state === "success" || state === "order-qr";

  app.dataset.state = state;
  app.innerHTML = (isResult ? successPage(Boolean(modal)) : phonePage(Boolean(modal))) + (modal ? modal() : "");
  document.body.classList.toggle("has-dialog", Boolean(modal));
}

function navigate(next) {
  const url = new URL(window.location.href);
  url.searchParams.set("state", next);
  history.pushState(null, "", url);
  window.scrollTo(0, 0);
  render();
  const focusTarget = document.getElementById("dialog") ?? document.getElementById("success-banner");
  if (focusTarget) {
    focusTarget.tabIndex = -1;
    focusTarget.focus({ preventScroll: true });
  }
}

app.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.submitter?.dataset.next) navigate(event.submitter.dataset.next);
});
app.addEventListener("click", (event) => {
  const button = event.target.closest('button[type="button"][data-next]');
  if (button) navigate(button.dataset.next);
});
window.addEventListener("popstate", render);
render();
