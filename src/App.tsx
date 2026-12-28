import { useEffect, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  shield: <><path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/></>,
  search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
  box: <><path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10m-5-16 9 4"/></>,
  user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  chart: <><path d="M3 3v18h18M8 16v-3m5 3V8m5 8v-6"/></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
  book: <><path d="M12 6v15m0-15C7 2 3 4 3 4v14s4-2 9 3c5-5 9-3 9-3V4s-4-2-9 2Z"/></>,
  bag: <><path d="M4 8h16l1 13H3L4 8Zm4 0V6a4 4 0 0 1 8 0v2"/></>,
  alert: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v1"/></>,
  chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.5A8.5 8.5 0 1 1 21 11.5Z"/>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}

const games = [
  { id: 'roblox', name: 'Roblox', unit: 'Robux', color: '#313348', light: '#edeef5', art: '#666780', time: '14 мин' },
  { id: 'fortnite', name: 'Fortnite', unit: 'V-Bucks', color: '#154bad', light: '#e3efff', art: '#4887ea', time: '22 мин' },
  { id: 'wild-cores', name: 'Wild Rift', unit: 'Wild Cores', color: '#5b33b5', light: '#eee6ff', art: '#9a64e8', time: '28 мин' },
  { id: 'crystals', name: 'Genshin Impact', unit: 'Кристаллы', color: '#117674', light: '#dff7f2', art: '#3dabac', time: '35 мин' },
]
const regions = { jp: 'Япония', pl: 'Польша', tr: 'Турция', fr: 'Франция', global: 'Глобальный' }
type Region = keyof typeof regions
const lots = [
  { id: 'r1', game: 'roblox', amount: 1000, price: 9.90, region: 'jp', mins: 15 },
  { id: 'f1', game: 'fortnite', amount: 800, price: 3.69, region: 'tr', mins: 25 },
  { id: 'w1', game: 'wild-cores', amount: 1000, price: 8.49, region: 'global', mins: 30 },
  { id: 'c1', game: 'crystals', amount: 980, price: 13.49, region: 'global', mins: 45 },
  { id: 'r2', game: 'roblox', amount: 1000, price: 14.50, region: 'pl', mins: 40 },
  { id: 'f2', game: 'fortnite', amount: 800, price: 9.62, region: 'fr', mins: 45 },
  { id: 'r3', game: 'roblox', amount: 2000, price: 18.90, region: 'jp', mins: 30 },
  { id: 'f3', game: 'fortnite', amount: 2800, price: 14.90, region: 'tr', mins: 55 },
] satisfies { id: string; game: string; amount: number; price: number; region: Region; mins: number }[]
type Lot = (typeof lots)[number]
type Game = (typeof games)[number]
const gameOf = (id: string) => games.find(g => g.id === id) ?? games[0]
const money = (n: number) => `$${n.toFixed(2)}`
const qty = (n: number) => new Intl.NumberFormat('ru-RU').format(n)
const payments = ['СБП', 'Банковская карта', 'SberPay', 'Т-Банк']
const steps = [
  { icon: 'bag', title: 'Покупка', detail: 'Вы выбираете лот и оплачиваете заказ.' },
  { icon: 'lock', title: 'Эскроу', detail: 'Деньги резервируются, продавец их ещё не получает.' },
  { icon: 'check', title: 'Подтверждение', detail: 'Проверяете, что валюта пришла на ваш аккаунт.' },
  { icon: 'card', title: 'Выплата', detail: 'Только после подтверждения деньги уходят продавцу.' },
]
const articles = [
  { id: 'safe-robux', tag: 'ROBLOX', icon: 'shield', title: 'Безопасно ли покупать Robux?', brief: 'Что проверить перед покупкой и как эскроу защищает оплату.', game: 'roblox', paragraphs: ['Проверьте регион предложения, имя получателя и способ доставки перед оплатой. Никому не передавайте пароль, коды подтверждения или доступ к аккаунту.', 'При покупке с эскроу продавец не получает деньги сразу. Подтвердите заказ только после того, как увидите правильное количество валюты в игре.', 'Если валюта не пришла или сумма не совпадает, не подтверждайте получение. Откройте спор на странице заказа. Перед покупкой сверяйтесь с правилами вашей игры: эскроу не отменяет ограничения издателя.'] },
  { id: 'wait-vbucks', tag: 'FORTNITE', icon: 'clock', title: 'Сколько ждать V-Bucks?', brief: 'Как сроки зависят от региона и что делать, если заказ задерживается.', game: 'fortnite', paragraphs: ['Смотрите срок конкретного лота: среднее по игре — ориентир, а не обещание для каждого заказа.', 'Отслеживайте этап доставки на странице заказа. Если заявленный срок истёк и валюта не пришла, напишите в поддержку или откройте спор.', 'Пополняйте баланс для совместимого региона. Более дешёвый лот не подходит, если условия вашего аккаунта не совпадают с требованиями предложения.'] },
]
const faq = [
  ['Что такое эскроу?', 'Это резервирование оплаты до получения валюты. Продавец получает деньги только после подтверждения покупателя. В деморежиме деньги не резервируются.'],
  ['Нужен ли пароль от игрового аккаунта?', 'Нет. Для оформления требуется только игровой ID. Не передавайте пароль или коды подтверждения.'],
  ['Что делать, если валюта не пришла?', 'Не подтверждайте получение. Откройте спор или напишите в поддержку со страницы заказа.'],
  ['Как выбрать регион?', 'Выбирайте лот, совместимый с регионом вашего аккаунта. Сравнить цену и срок можно прямо в каталоге.'],
]

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#503bdc] px-4 text-sm font-bold text-white hover:bg-[#422ec4]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-soft'
const surface = 'rounded-2xl border border-line bg-white'
const control = 'min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink'
const pill = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold'
const wrap = 'mx-auto w-full max-w-[1440px] px-4 sm:px-8 xl:px-16'

function navigate(to: string) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  if (to.includes('#')) requestAnimationFrame(() => document.getElementById(to.split('#')[1])?.scrollIntoView())
  else window.scrollTo(0, 0)
}
function Link({ to, className = '', children }: { to: string; className?: string; children: ReactNode }) {
  function click(e: MouseEvent<HTMLAnchorElement>) {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) { e.preventDefault(); navigate(to) }
  }
  return <a href={to} onClick={click} className={className}>{children}</a>
}
function Mark() {
  return <Link to="/" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[23px] font-extrabold tracking-tight"><span className="grid size-9 place-items-center rounded-[11px] bg-brand text-white"><Icon name="shield" size={23}/></span>Loot<span className="-ml-2.5 text-indigo">Safe</span></Link>
}
function Emblem({ game, className = '' }: { game: Game; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 100 100" fill="none">
    {game.id === 'roblox' ? <><path d="m26 15 61 17-17 61-61-17Z" fill="#202239"/><path d="m26 8 61 17-17 61-61-17Z" fill="#45465f"/><path d="m31 14 50 14-14 51-51-14Z" stroke="#8789a6"/><path d="m43 36 20 5-5 20-20-5Z" fill="#eff0f8"/></> :
      game.id === 'fortnite' ? <><circle cx="50" cy="54" r="39" fill="#1a4bae"/><circle cx="50" cy="47" r="39" fill="#4084eb"/><circle cx="50" cy="47" r="32" fill="#bddbff" stroke="#e7f4ff" strokeWidth="2"/><path d="m31 32 9 31h15l14-31H57l-8 21-5-21Z" fill="#2e65bf"/><path d="M34 20a30 30 0 0 1 17-5" stroke="white" strokeWidth="3" strokeLinecap="round"/></> :
      game.id === 'wild-cores' ? <><path d="M49 5 82 25l9 35-24 26-37 4L9 59l9-33Z" fill="#673aba"/><path d="M49 5 81 25l9 32-27 23-33 4L9 54l9-30Z" fill="#a675ec"/><path d="m49 14 27 20-3 29-28 12-23-22 4-24Z" fill="#cfb2ff"/><path d="m49 14-6 32 33-12-3 29-30-17 2 29-23-22 21-7-17-17Z" fill="#8657d3"/><path d="m49 14 3 23 24-3-20 12 17 17-24-8-4 20-6-22-17 0 17-11-13-13 19 9Z" fill="#eee1ff"/></> :
      <><path d="M51 5 78 27l-4 43-22 23-26-24-5-37Z" fill="#227c83"/><path d="M51 5 78 27l-4 37-22 23-26-23-5-32Z" fill="#74dad4"/><path d="M51 5 50 39 21 32l5 32 24-25 2 48 22-23-24-25 28-12Z" fill="#3cb9bb"/><path d="m51 5-1 34 24 25-18-28 22-9Z" fill="#c5fff0"/><path d="M86 52v20m-10-10h20M14 15v16m-8-8h16" stroke="#4ea9a6" strokeWidth="2"/></>}
  </svg>
}
function Search({ small = false, initial = '' }: { small?: boolean; initial?: string }) {
  const [value, setValue] = useState(initial)
  return <form role="search" aria-label={small ? 'Поиск в меню' : 'Поиск по каталогу'} onSubmit={e => { e.preventDefault(); navigate(`/?q=${encodeURIComponent(value.trim())}#catalog`) }} className={`flex min-w-0 items-center gap-2 rounded-xl border border-line bg-white pl-3 text-muted has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-indigo ${small ? 'h-11' : 'h-14 shadow-[0_4px_14px_#4b30ab0d]'}`}>
    <Icon name="search" size={19}/><input aria-label="Игра или валюта" placeholder={small ? 'Поиск по каталогу' : 'Найти игру или валюту'} value={value} onChange={e => setValue(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted focus-visible:outline-none"/>
    <button aria-label="Найти" className={small ? 'min-h-11 px-2 text-indigo' : `${primary} mr-1 min-h-11 px-5`}>{small ? <Icon name="arrow" size={16}/> : 'Найти'}</button>
  </form>
}
function Header({ count }: { count: number }) {
  const [menu, setMenu] = useState(false)
  return <header className="border-b border-line bg-white"><div className={`${wrap} flex min-h-[72px] flex-wrap items-center gap-x-5 gap-y-2 py-2`}>
    <Mark/>
    <div className="relative"><button onClick={() => setMenu(!menu)} aria-expanded={menu} className="flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-bold hover:bg-soft"><Icon name="grid" size={17}/> Каталог <Icon name="chevron" size={14}/></button>
      {menu && <div className={`${surface} absolute top-full left-0 z-30 w-48 p-1.5 shadow-lg`} onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); e.currentTarget.previousElementSibling instanceof HTMLElement && e.currentTarget.previousElementSibling.focus() } }}>{games.map(g => <div key={g.id} onClick={() => setMenu(false)}><Link to={`/${g.id}`} className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-soft">{g.id === 'roblox' || g.id === 'fortnite' ? g.name : g.unit}</Link></div>)}</div>}
    </div>
    <div className="hidden w-[200px] xl:block"><Search small/></div>
    <nav aria-label="Основная навигация" className="order-last flex w-full flex-wrap items-center gap-x-5 text-sm font-semibold text-muted lg:order-none lg:ml-auto lg:w-auto">
      <Link to="/#escrow" className="flex min-h-11 items-center hover:text-indigo">Как работает эскроу</Link><Link to="/guides" className="flex min-h-11 items-center hover:text-indigo">Гайды</Link><Link to="/trust" className="flex min-h-11 items-center hover:text-indigo">Статус и споры</Link>
    </nav>
    <div className="ml-auto flex items-center gap-1 sm:gap-2 lg:ml-0"><Link to="/account" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold hover:bg-soft"><Icon name="user" size={18}/><span className="hidden sm:inline">Кабинет</span><span className="sr-only sm:hidden">Кабинет</span></Link>
      <Link to="/account?tab=orders" className={secondary + ' px-2.5'}><Icon name="box" size={17}/><span className="hidden min-[1380px]:inline">Заказы</span><span className="sr-only min-[1380px]:hidden">Активные заказы</span><span className="rounded-md bg-soft px-1.5 py-0.5 text-xs text-indigo">{count}</span></Link></div>
  </div></header>
}
function HeroArt() {
  return <div aria-hidden="true" className="relative mx-auto hidden h-[332px] w-full max-w-[550px] lg:block">
    <svg viewBox="0 0 550 332" className="absolute inset-0 h-full w-full" fill="none">
      <defs><linearGradient id="shield-fill" x1="140" y1="60" x2="420" y2="285" gradientUnits="userSpaceOnUse"><stop stopColor="#a38eff"/><stop offset=".5" stopColor="#694df6"/><stop offset="1" stopColor="#4727cf"/></linearGradient><linearGradient id="shield-glass" x1="207" y1="80" x2="367" y2="269" gradientUnits="userSpaceOnUse"><stop stopColor="#aa95ff"/><stop offset="1" stopColor="#6140e5"/></linearGradient><pattern id="dot-grid" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.25" fill="#b7a6f1"/></pattern><filter id="shield-shadow" x="-30%" y="-20%" width="160%" height="170%"><feDropShadow dx="0" dy="15" stdDeviation="17" floodColor="#5b3ad6" floodOpacity=".28"/></filter></defs>
      <rect x="46" y="25" width="464" height="285" rx="36" fill="url(#dot-grid)" opacity=".58"/>
      <ellipse cx="280" cy="170" rx="181" ry="128" stroke="#c6b7fa" strokeDasharray="5 7"/><ellipse cx="280" cy="170" rx="145" ry="103" stroke="#c8bbf6"/>
      <path d="M55 168h58m333 0h46M280 17v24m0 262v18" stroke="#c9baf4"/>
      <circle cx="112" cy="168" r="4" fill="#957bf4"/><circle cx="447" cy="168" r="4" fill="#957bf4"/><circle cx="280" cy="39" r="4" fill="#957bf4"/>
      <path d="M279 52c24 19 55 29 101 33v65c0 66-42 110-101 140-60-30-101-74-101-140V85c46-4 77-14 101-33Z" fill="url(#shield-fill)" stroke="#f9f6ff" strokeWidth="3" filter="url(#shield-shadow)"/>
      <path d="M279 72c24 16 51 24 82 29v49c0 55-33 92-82 119-49-27-82-64-82-119v-49c31-5 58-13 82-29Z" fill="url(#shield-glass)" stroke="#cdbfff" strokeWidth="1.5"/>
      <path d="M279 73v194c49-27 82-64 82-117v-49c-31-5-58-13-82-28Z" fill="#3f1eb6" opacity=".15"/>
      <circle cx="279" cy="161" r="42" fill="#efebff" fillOpacity=".18" stroke="#d6caff"/>
      <path d="m260 161 13 13 26-29" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M137 87h16m-8-8v16m255 137h18m-9-9v18M420 57h22m-11-11v22M116 281h14m-7-7v14" stroke="#a78df8" strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <div className="absolute top-[66px] left-[3%] flex items-center gap-3 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-[0_10px_35px_#39207920]"><span className="grid size-10 place-items-center rounded-xl bg-soft text-indigo"><Icon name="lock" size={20}/></span><div><div className="text-sm font-extrabold">Оплата в эскроу</div><div className="text-sm text-muted">Деньги защищены</div></div></div>
    <div className="absolute right-0 bottom-[69px] flex items-center gap-3 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-[0_10px_35px_#39207920]"><span className="grid size-10 place-items-center rounded-xl bg-[#e4f8ed] text-[#087650]"><Icon name="check" size={21}/></span><div><div className="text-sm font-extrabold">Валюта получена</div><div className="text-sm text-muted">Заказ подтверждён</div></div></div>
  </div>
}
function Hero() {
  return <section className="grid items-center gap-4 overflow-hidden rounded-[28px] border border-[#e3dbff] bg-[radial-gradient(ellipse_at_78%_49%,#e0d5ff,transparent_59%),linear-gradient(110deg,#f4f0ff,#ede6ff)] px-5 py-8 sm:px-10 lg:grid-cols-[1.07fr_1fr] lg:px-12 lg:py-7">
    <div><span className="inline-flex items-center gap-2 rounded-full border border-[#d9cdfa] bg-white/70 px-3 py-1.5 text-xs font-extrabold tracking-[.075em] text-indigo"><Icon name="shield" size={15}/> МАРКЕТПЛЕЙС С ЭСКРОУ</span>
      <h1 className="mt-4 text-[clamp(34px,4.25vw,65px)] leading-[1.02] font-extrabold tracking-[-.055em]">Игровая валюта.<br/><span className="text-indigo">Без лишних нервов.</span></h1>
      <p className="mt-4 max-w-[440px] text-base leading-6 text-muted lg:text-[17px]">Оплата под защитой до получения валюты. Вы подтверждаете заказ — продавец получает деньги.</p>
      <div className="mt-6 max-w-[475px]"><Search/></div>
      <div className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted"><span className="mr-1">Быстрый выбор:</span>{games.slice(0, 2).map(g => <Link key={g.id} to={`/${g.id}`} className="group inline-flex min-h-11 items-center"><span className="inline-flex items-center gap-1.5 rounded-full border border-[#dbd1f6] bg-white/75 px-3 py-1.5 font-bold text-ink group-hover:bg-white"><Emblem game={g} className="size-4"/>{g.unit}<Icon name="arrow" size={13}/></span></Link>)}</div>
    </div><HeroArt/>
  </section>
}
const signal = [
  ['shield', 'Защита эскроу', 'Оплата под защитой', '/#escrow', 'bg-soft text-indigo'],
  ['clock', 'SLA ≤ 2 ч', 'Срок доставки известен', '/trust', 'bg-[#e5f7ee] text-[#07734f]'],
  ['chart', '0,4% споров', 'Открытая статистика', '/trust', 'bg-soft text-indigo'],
  ['card', 'Локальные оплаты', 'СБП, карты, SberPay, Т-Банк', '/checkout', 'bg-[#e9f0ff] text-[#234eaa]'],
]
function TrustStrip() {
  return <div className={`${surface} mt-5 grid grid-cols-1 divide-line min-[500px]:grid-cols-2 lg:grid-cols-4 lg:divide-x`}>
    {signal.map(([icon, title, text, to, color]) => <Link key={title} to={to} className="flex min-h-[82px] items-center gap-3 rounded-xl px-4 py-3 hover:bg-[#fbfaff] xl:px-5"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}><Icon name={icon} size={21}/></span><span><span className="block text-[15px] font-extrabold">{title}</span><span className="block text-sm text-muted">{text}</span></span></Link>)}
  </div>
}
function LotCard({ lot }: { lot: Lot }) {
  const game = gameOf(lot.game)
  return <article className={`${surface} flex min-w-0 flex-col overflow-hidden`}>
    <div className="relative h-[118px] overflow-hidden p-4" style={{ background: `radial-gradient(circle at 78% 45%,white,transparent 75%),${game.light}`, color: game.color }}>
      <svg aria-hidden="true" viewBox="0 0 200 120" className="absolute right-0 top-0 h-full w-52" fill="none"><circle cx="134" cy="61" r="52" stroke={game.art} opacity=".28"/><circle cx="134" cy="61" r="68" stroke={game.art} opacity=".24" strokeDasharray="4 6"/><path d="M29 53h14m-7-7v14m146 27h12m-6-6v12" stroke={game.art} opacity=".65"/></svg>
      <span className="relative z-10 rounded-full bg-white/90 px-2.5 py-1 text-xs font-extrabold">{game.name}</span><Emblem game={game} className="absolute right-5 top-3 size-[96px] rotate-[-10deg] drop-shadow-[0_7px_9px_#23124930]"/>
    </div>
    <div className="flex flex-1 flex-col p-4"><h3 className="text-lg font-extrabold">{qty(lot.amount)} {game.unit}</h3><div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted"><span className="inline-flex items-center gap-1"><Icon name="globe" size={15}/>{regions[lot.region]}</span><span className="inline-flex items-center gap-1 text-[#087650]"><Icon name="bolt" size={15}/>до {lot.mins} мин</span></div>
      <div className="mt-3"><span className={`${pill} bg-soft text-indigo`}><Icon name="shield" size={14}/> Под защитой эскроу</span></div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3"><strong className="text-xl font-extrabold">{money(lot.price)}</strong><Link to={`/checkout?lot=${lot.id}`} className={primary}>Купить <Icon name="arrow" size={15}/></Link></div>
    </div>
  </article>
}
function Catalog({ game, query = '' }: { game?: Game; query?: string }) {
  const [gameId, setGameId] = useState(game?.id ?? '')
  const [speed, setSpeed] = useState('')
  const [region, setRegion] = useState('')
  const [sort, setSort] = useState('')
  const [expanded, setExpanded] = useState(false)
  const list = lots.filter(l => (!gameId || l.game === gameId) && (!speed || l.mins <= Number(speed)) && (!region || l.region === region) && `${gameOf(l.game).name} ${gameOf(l.game).unit} ${l.amount} ${qty(l.amount)} ${regions[l.region]} ${l.game === 'roblox' ? 'роблокс робуксы робукс' : l.game === 'fortnite' ? 'фортнайт в баксы в-баксы' : ''}`.toLowerCase().includes(query.toLowerCase()))
  if (sort === 'price') list.sort((a, b) => a.price - b.price)
  if (sort === 'speed') list.sort((a, b) => a.mins - b.mins)
  const shown = expanded || game || query || gameId || speed || region || sort ? list : list.slice(0, 4)
  return <section id="catalog" className="scroll-mt-6"><div className="flex flex-wrap items-end justify-between gap-4"><div><div className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-[.12em] text-indigo"><span className="size-2 rounded-full bg-brand"/> {game ? game.name.toUpperCase() : 'ВЫБИРАЙТЕ СПОКОЙНО'}</div><h2 className="text-[30px] leading-tight font-extrabold tracking-tight sm:text-[36px]">{game ? `Лоты ${game.unit}` : 'Каталог игровой валюты'}</h2><p className="mt-1 text-sm text-muted sm:text-base">{query ? `Результаты поиска: «${query}»` : 'Сравните цены, регионы и время доставки — все лоты под защитой.'}</p></div>{query && <Link to="/#catalog" className={secondary}>Сбросить поиск</Link>}</div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
      {!game && <div className="flex flex-wrap items-center gap-2" aria-label="Фильтр по игре">{[{ id: '', unit: 'Все игры' }, ...games].map(g => <button key={g.id} onClick={() => setGameId(g.id)} aria-pressed={gameId === g.id} className={`inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border px-3 text-sm font-bold ${gameId === g.id ? 'border-[#ded4ff] bg-[#ede7ff] text-indigo' : 'border-line bg-white text-muted hover:text-indigo'}`}>{g.id ? <Emblem game={gameOf(g.id)} className="size-[17px]"/> : <Icon name="grid" size={16}/>} {g.id === 'roblox' ? 'Roblox' : g.id === 'fortnite' ? 'Fortnite' : g.unit}</button>)}</div>}
      <div className="flex flex-wrap items-center gap-2">{[
        { label: 'Скорость', value: speed, set: setSpeed, options: [['', 'Скорость'], ['30', 'До 30 мин'], ['60', 'До 1 часа']] },
        { label: 'Регион', value: region, set: setRegion, options: [['', 'Регион'], ...Object.entries(regions)] },
        { label: 'Сортировка', value: sort, set: setSort, options: [['', 'Популярные'], ['price', 'По цене'], ['speed', 'По скорости']] },
      ].map(f => <label key={f.label} className="relative min-w-0"><span className="sr-only">{f.label}</span><select value={f.value} onChange={e => f.set(e.target.value)} className={`${control} appearance-none pr-8 font-semibold`} >{f.options.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select><span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-muted"><Icon name="chevron" size={15}/></span></label>)}</div>
    </div>
    {shown.length ? <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{shown.map(l => <LotCard lot={l} key={l.id}/>)}</div> : <p className={`${surface} mt-4 p-6 text-muted`}>Лоты не найдены. Попробуйте изменить поиск или фильтры.</p>}
    {shown.length < list.length && <button className={`${secondary} mt-5`} onClick={() => setExpanded(true)}>Показать все лоты <Icon name="arrow" size={16}/></button>}
  </section>
}
function Escrow() {
  return <section id="escrow" className={`${surface} scroll-mt-6 p-6 sm:p-8`}><Heading eyebrow="БЕЗОПАСНАЯ СДЕЛКА" title="Как работает эскроу" detail="Четыре шага от покупки до завершения заказа."/><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{steps.map((s, i) => <div key={s.title} className="rounded-xl bg-[#f8f6ff] p-4"><div className="flex items-center justify-between text-indigo"><span className="grid size-10 place-items-center rounded-lg bg-white"><Icon name={s.icon}/></span><span className="text-sm font-bold">0{i + 1}</span></div><h3 className="mt-3 font-extrabold">{s.title}</h3><p className="mt-1 text-sm text-muted">{s.detail}</p></div>)}</div></section>
}
function Heading({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return <><div className="mb-2 text-xs font-extrabold tracking-[.12em] text-indigo">{eyebrow}</div><h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>{detail && <p className="mt-2 text-muted">{detail}</p>}</>
}
function PageHead({ eyebrow, title, detail }: { eyebrow: string; title: string; detail: string }) {
  return <div className="rounded-[24px] border border-[#e3dbff] bg-[linear-gradient(110deg,#f4f0ff,#eae2ff)] p-6 sm:p-9"><div className="mb-2 text-xs font-extrabold tracking-[.12em] text-indigo">{eyebrow}</div><h1 className="text-3xl font-extrabold tracking-tight sm:text-[44px]">{title}</h1><p className="mt-2 max-w-2xl text-muted">{detail}</p></div>
}
function GuideCards() {
  return <div className="grid gap-4 sm:grid-cols-2">{articles.map(a => <Link key={a.id} to={`/guides/${a.id}`} className={`${surface} block p-5 hover:border-[#a591f7]`}><span className="grid size-10 place-items-center rounded-xl bg-soft text-indigo"><Icon name={a.icon}/></span><span className="mt-4 block text-xs font-extrabold tracking-widest text-indigo">{a.tag}</span><h3 className="mt-1 text-xl font-extrabold">{a.title}</h3><p className="mt-2 text-sm text-muted">{a.brief}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-indigo">Читать гайд <Icon name="arrow" size={16}/></span></Link>)}</div>
}
function FAQ() {
  return <section className={`${surface} p-5 sm:p-7`}><h2 className="mb-3 text-2xl font-extrabold">Частые вопросы</h2>{faq.map(([q, a]) => <details key={q} className="group border-t border-line"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-bold">{q}<span className="group-open:rotate-180"><Icon name="chevron" size={17}/></span></summary><p className="pb-4 text-sm text-muted">{a}</p></details>)}</section>
}
function GamePage({ game }: { game: Game }) {
  const compare = lots.filter(l => l.game === game.id).slice(0, 2)
  return <div className="space-y-8"><PageHead eyebrow="КАТАЛОГ ИГРЫ" title={`${game.name} · ${game.unit}`} detail={`Среднее время доставки: ${game.time}. Сравните предложения для вашего региона — цена заказа видна до оплаты.`}/>
    <section className={`${surface} p-5 sm:p-7`}><Heading eyebrow="СРАВНЕНИЕ РЕГИОНОВ" title="Выберите регион аккаунта" detail="Сравнивайте цены только для совместимых с вашим аккаунтом регионов."/><div className="mt-4 grid gap-3 sm:grid-cols-2">{compare.map((l, i) => <div key={l.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-canvas p-4"><div><div className="font-extrabold">{regions[l.region]} · {qty(l.amount)} {game.unit}</div><div className="mt-1 text-sm text-muted">{i === 0 && compare.length > 1 ? 'Ниже цена · ' : ''}до {l.mins} мин</div></div><Link to={`/checkout?lot=${l.id}`} className={secondary}>{money(l.price)} <Icon name="arrow" size={16}/></Link></div>)}</div></section>
    <Catalog game={game}/><FAQ/></div>
}

type Order = { id: string; lot: string; player: string; payment: string; created: number; status: 'pending' | 'delivered' | 'complete' | 'dispute'; messages: string[] }
function load<T,>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback } catch { return fallback } }
function store(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* current session still works */ } }
function DemoNote({ children }: { children: ReactNode }) { return <p role="note" className="rounded-xl border border-[#dcd3ff] bg-soft px-4 py-3 text-sm text-indigo">{children}</p> }
function Checkout({ selected, onOrder }: { selected: string | null; onOrder: (o: Order) => void }) {
  const [lotId, setLot] = useState(lots.find(l => l.id === selected)?.id ?? lots[0].id)
  const [payment, setPayment] = useState(payments[0])
  const lot = lots.find(l => l.id === lotId) ?? lots[0]
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const input = e.currentTarget.elements.namedItem('player') as HTMLInputElement
    const player = input.value.trim()
    if (player.length < 3) { input.setCustomValidity('Введите игровой ID: минимум 3 символа.'); input.reportValidity(); return }
    const id = Date.now().toString(36).toUpperCase()
    onOrder({ id, lot: lot.id, player, payment, created: Date.now(), status: 'pending', messages: [] })
    navigate(`/orders/${id}`)
  }
  return <div className="space-y-5"><PageHead eyebrow="БЕЗОПАСНАЯ ПОКУПКА" title="Оформление заказа" detail="Проверьте игровой ID, регион и итоговую стоимость."/><DemoNote>Деморежим: деньги не списываются и не резервируются. Не вводите платёжные данные или пароль.</DemoNote>
    <form onSubmit={submit} className="grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]"><div className={`${surface} space-y-5 p-5 sm:p-7`}><label className="block text-sm font-bold">Лот<select className={`${control} mt-2`} value={lotId} onChange={e => setLot(e.target.value)}>{lots.map(l => <option key={l.id} value={l.id}>{qty(l.amount)} {gameOf(l.game).unit} · {regions[l.region]} · {money(l.price)}</option>)}</select></label>
      <label className="block text-sm font-bold">Игровой ID<input name="player" required minLength={3} maxLength={80} onInput={e => e.currentTarget.setCustomValidity('')} placeholder="Например, Player123" className={`${control} mt-2`}/></label>
      <fieldset><legend className="mb-2 font-extrabold">Способ оплаты</legend><div className="grid gap-2 sm:grid-cols-2">{payments.map(p => <label key={p} className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 text-sm font-bold ${payment === p ? 'border-[#ad9afc] bg-soft text-indigo' : 'border-line'}`}><input type="radio" name="payment" checked={payment === p} onChange={() => setPayment(p)} className="accent-[#503bdc]"/>{p}</label>)}</div></fieldset>
    </div><aside className={`${surface} p-5 sm:p-7`}><h2 className="text-xl font-extrabold">Итого к оплате</h2><dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between gap-3"><dt>{qty(lot.amount)} {gameOf(lot.game).unit}</dt><dd>{money(lot.price)}</dd></div><div className="flex justify-between gap-3"><dt>Комиссия</dt><dd>$0.00</dd></div><div className="flex justify-between gap-3 border-t border-line pt-3 text-xl font-extrabold"><dt>Итого</dt><dd>{money(lot.price)}</dd></div></dl>
      <div className="mt-4 flex gap-2 rounded-xl bg-soft p-3 text-sm text-indigo"><Icon name="lock"/><span><strong>Оплата в эскроу</strong><br/>В реальной сделке деньги заморожены до подтверждения получения.</span></div><button type="submit" className={`${primary} mt-4 w-full`}>Создать демозаказ <Icon name="arrow" size={16}/></button></aside></form></div>
}
const orderLabel = { pending: 'Ожидает доставки', delivered: 'Доставлен', complete: 'Завершён', dispute: 'Открыт спор' }
const orderColor = { pending: 'bg-[#fff0d9] text-[#8b460a]', delivered: 'bg-soft text-indigo', complete: 'bg-[#e4f8ed] text-[#087650]', dispute: 'bg-[#ffebeb] text-[#aa2020]' }
function OrderPage({ order, update }: { order: Order; update: (o: Order) => void }) {
  const [now, setNow] = useState(Date.now)
  const [message, setMessage] = useState('')
  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(t) }, [])
  const sec = Math.max(0, Math.ceil((order.created + 2 * 60 * 60 * 1000 - now) / 1000))
  const timer = [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].map(v => String(v).padStart(2, '0')).join(':')
  const level = order.status === 'complete' ? 4 : order.status === 'delivered' ? 3 : 2
  const lot = lots.find(l => l.id === order.lot) ?? lots[0]
  function send(e: FormEvent) { e.preventDefault(); if (message.trim()) { update({ ...order, messages: [...order.messages, message.trim()] }); setMessage('') } }
  return <div className="space-y-5"><PageHead eyebrow="ТРЕКИНГ ЗАКАЗА" title={`Заказ № ${order.id}`} detail={`${qty(lot.amount)} ${gameOf(lot.game).unit} · ${regions[lot.region]} · ${money(lot.price)}`}/><DemoNote>Это демозаказ. Доставка и оплата не выполняются, а сообщения не отправляются оператору.</DemoNote>
    <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]"><section className={`${surface} p-5 sm:p-7`}><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-extrabold">Ход заказа</h2><span className={`${pill} ${orderColor[order.status]}`}>{orderLabel[order.status]}</span></div>
      <ol className="mt-4 divide-y divide-line">{['Покупка оформлена', 'Оплата в эскроу', 'Доставка и подтверждение', 'Выплата продавцу'].map((s, i) => <li key={s} className="flex items-center gap-3 py-3 text-sm font-bold"><span className={`grid size-9 place-items-center rounded-full ${i < level ? 'bg-soft text-indigo' : 'bg-canvas text-muted'}`}>{i < level ? <Icon name="check" size={17}/> : i + 1}</span>{s}</li>)}</ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {order.status === 'pending' && <button className={secondary} onClick={() => update({ ...order, status: 'delivered' })}>Имитировать доставку</button>}
        {order.status === 'delivered' && <button className={primary} onClick={() => update({ ...order, status: 'complete' })}>Подтвердить получение</button>}
        {(order.status === 'pending' || order.status === 'delivered') && <button className="min-h-11 rounded-xl border border-[#f1b3b3] px-4 text-sm font-bold text-[#aa2020] hover:bg-[#ffebeb]" onClick={() => update({ ...order, status: 'dispute' })}>Открыть спор</button>}
      </div></section>
      <aside className="space-y-4"><section className={`${surface} p-5`}><div className="flex items-center gap-2 font-extrabold"><Icon name="clock"/> SLA ≤ 2 ч</div><div className="mt-2 text-3xl font-extrabold">{order.status === 'pending' ? timer : '—'}</div><p className="mt-1 text-sm text-muted">{order.status === 'pending' ? sec ? 'До окончания срока доставки' : 'Срок истёк. Вы можете открыть спор.' : 'Доставка больше не ожидается'}</p></section>
      <section className={`${surface} p-5`}><h2 className="flex items-center gap-2 text-lg font-extrabold"><Icon name="chat"/> Чат с поддержкой</h2><div aria-live="polite" className="mt-3 space-y-2 break-words">{order.messages.length ? order.messages.map((m, i) => <p key={i} className="rounded-xl bg-soft p-3 text-sm">{m}</p>) : <p className="text-sm text-muted">Сообщений пока нет.</p>}</div><form onSubmit={send} className="mt-3 flex flex-wrap gap-2"><input aria-label="Сообщение в поддержку" value={message} onChange={e => setMessage(e.target.value)} maxLength={1000} placeholder="Ваше сообщение" required className={`${control} min-w-36 flex-1`}/><button className={primary}>Отправить</button></form></section></aside></div></div>
}
const tabs = [['orders', 'Заказы'], ['history', 'История'], ['payments', 'Оплаты'], ['disputes', 'Споры'], ['settings', 'Настройки']]
function Account({ orders, tab }: { orders: Order[]; tab: string }) {
  const [name, setName] = useState(() => load('lootsafe.profile', ''))
  const [saved, setSaved] = useState(false)
  const list = orders.filter(o => tab === 'history' ? o.status === 'complete' : tab === 'disputes' ? o.status === 'dispute' : tab === 'orders' ? o.status === 'pending' || o.status === 'delivered' : true)
  return <div className="space-y-5"><PageHead eyebrow="МОЙ LOOTSAFE" title="Кабинет" detail="Заказы, оплаты и споры в одном месте. Данные хранятся в этом браузере."/><nav className="flex flex-wrap gap-2" aria-label="Разделы кабинета">{tabs.map(([id, label]) => <Link key={id} to={`/account?tab=${id}`} className={id === tab ? primary : secondary}>{label}</Link>)}</nav>
    <section className={`${surface} p-5 sm:p-7`}><h2 className="mb-4 text-2xl font-extrabold">{tabs.find(([id]) => id === tab)?.[1]}</h2>
      {tab === 'settings' ? <form onSubmit={e => { e.preventDefault(); store('lootsafe.profile', name.trim()); setSaved(true) }} className="max-w-sm space-y-3"><label className="block text-sm font-bold">Имя профиля<input value={name} onChange={e => {setName(e.target.value); setSaved(false)}} className={`${control} mt-2`} maxLength={60}/></label><button className={primary}>Сохранить</button>{saved && <p role="status" className="text-sm text-[#087650]">Настройки сохранены в этом браузере.</p>}</form> :
        list.length ? <ul className="divide-y divide-line">{list.map(o => { const l = lots.find(x => x.id === o.lot) ?? lots[0]; return <li key={o.id}><Link to={`/orders/${o.id}`} className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3"><span><strong>№ {o.id} · {qty(l.amount)} {gameOf(l.game).unit}</strong><span className="block text-sm text-muted">{new Date(o.created).toLocaleDateString('ru-RU')}{tab === 'payments' ? ` · ${o.payment} · ${money(l.price)} (демо, без списания)` : ''}</span></span><span className={`${pill} ${orderColor[o.status]}`}>{orderLabel[o.status]}</span></Link></li> })}</ul> :
        <div><p className="mb-3 text-muted">В этом разделе пока ничего нет.</p><Link to="/#catalog" className={secondary}>Перейти в каталог <Icon name="arrow" size={16}/></Link></div>}
    </section></div>
}
function Trust() {
  return <div className="space-y-5"><PageHead eyebrow="ОТКРЫТЫЕ ПОКАЗАТЕЛИ" title="Статус и споры" detail="Сроки доставки, показатели споров и правила возврата в одном месте."/><DemoNote>Показатели ниже иллюстрируют публичный дашборд. Это демонстрационные данные, а не статистика реальных сделок.</DemoNote>
    <div className="grid gap-4 sm:grid-cols-3">{[['0,4%', 'Заказов со спором', 'chart'], ['≤ 2 ч', 'Целевой SLA', 'clock'], ['98,9%', 'Доставлено в срок', 'check']].map(([v, t, i]) => <section className={`${surface} p-5`} key={t}><span className="grid size-10 place-items-center rounded-xl bg-soft text-indigo"><Icon name={i}/></span><strong className="mt-3 block text-3xl font-extrabold">{v}</strong><p className="mt-1 text-sm text-muted">{t}</p></section>)}</div>
    <section className={`${surface} p-5 sm:p-7`}><h2 className="text-2xl font-extrabold">Сроки доставки по играм</h2><dl className="mt-4 space-y-4">{games.map(g => <div key={g.id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-sm"><dt className="font-bold">{g.name}</dt><dd>{g.time}</dd><div aria-hidden="true" className="col-span-2 h-2 rounded-full bg-soft"><div className="h-2 rounded-full bg-brand" style={{ width: `${parseInt(g.time) / 120 * 100}%` }}/></div></div>)}</dl></section>
    <section id="refunds" className={`${surface} scroll-mt-6 p-5 sm:p-7`}><h2 className="text-2xl font-extrabold">Правила возврата</h2><p className="mt-3 text-muted">Если валюта не пришла к указанному сроку или получено меньше, откройте спор до подтверждения заказа. Пока спор открыт, выплата продавцу приостановлена. Если недоставка подтверждается, оплата возвращается исходным способом. В деморежиме возврат не требуется: списаний нет.</p></section><FAQ/></div>
}
function Footer() {
  return <footer className="mt-12 border-t border-line bg-white"><div className={`${wrap} flex flex-wrap items-start justify-between gap-5 py-7`}><div><Mark/><p className="mt-2 text-sm text-muted">Демонстрационный маркетплейс · без реальных платежей</p></div><nav aria-label="Ссылки в подвале" className="flex flex-wrap gap-x-5 text-sm font-bold text-muted"><Link to="/trust#refunds" className="flex min-h-11 items-center hover:text-indigo">Политика возврата</Link><Link to="/trust" className="flex min-h-11 items-center hover:text-indigo">SLA ≤ 2 ч</Link><Link to="/trust" className="flex min-h-11 items-center hover:text-indigo">Споры: 0,4% (демо)</Link></nav><div className="flex flex-wrap gap-2 py-2">{['СБП', 'Карты', 'SberPay', 'Т-Банк'].map(p => <span key={p} className="rounded-lg border border-line px-2.5 py-1 text-sm font-bold text-muted">{p}</span>)}</div></div></footer>
}
export default function App() {
  const [url, setUrl] = useState(() => location.pathname + location.search + location.hash)
  const [orders, setOrders] = useState<Order[]>(() => load('lootsafe.orders', []))
  useEffect(() => { const fn = () => setUrl(location.pathname + location.search + location.hash); window.addEventListener('popstate', fn); return () => window.removeEventListener('popstate', fn) }, [])
  useEffect(() => { store('lootsafe.orders', orders) }, [orders])
  const current = new URL(url, location.origin)
  const path = current.pathname.replace(/\/+$/, '') || '/'
  const query = current.searchParams.get('q') ?? ''
  const game = games.find(g => `/${g.id}` === path)
  const article = articles.find(a => `/guides/${a.id}` === path)
  const order = orders.find(o => `/orders/${o.id}` === path)
  const tab = current.searchParams.get('tab') ?? 'orders'
  const active = orders.filter(o => o.status === 'pending' || o.status === 'delivered').length
  const pageTitle = game?.name ?? article?.title ?? (order ? `Заказ № ${order.id}` : ({ '/checkout': 'Оформление заказа', '/account': 'Кабинет', '/trust': 'Статус и споры', '/guides': 'Гайды', '/': 'Игровая валюта с эскроу' }[path] ?? 'Страница не найдена'))
  useEffect(() => { document.title = `${pageTitle} | LootSafe`; document.documentElement.lang = 'ru' }, [pageTitle])
  let body: ReactNode
  if (path === '/') body = <><Hero/><TrustStrip/><div className="mt-8 space-y-10"><Catalog key={query} query={query}/><Escrow/><section><Heading eyebrow="ПОЛЕЗНО ЗНАТЬ" title="Гайды для покупателей"/><div className="mt-4"><GuideCards/></div></section></div></>
  else if (game) body = <GamePage key={game.id} game={game}/>
  else if (path === '/checkout') body = <Checkout key={url} selected={current.searchParams.get('lot')} onOrder={o => setOrders(prev => [o, ...prev])}/>
  else if (order) body = <OrderPage key={order.id} order={order} update={o => setOrders(prev => prev.map(x => x.id === o.id ? o : x))}/>
  else if (path === '/account') body = <Account orders={orders} tab={tabs.some(([id]) => id === tab) ? tab : 'orders'}/>
  else if (path === '/trust') body = <Trust/>
  else if (path === '/guides') body = <div className="space-y-5"><PageHead eyebrow="БАЗА ЗНАНИЙ" title="Гайды для покупателей" detail="Как покупать игровую валюту, проверять условия и действовать при задержке."/><GuideCards/></div>
  else if (article) body = <article className="space-y-5"><Link to="/guides" className={secondary}><Icon name="back" size={16}/> Все гайды</Link><PageHead eyebrow={article.tag} title={article.title} detail={article.brief}/><div className={`${surface} max-w-3xl space-y-4 p-5 leading-relaxed text-muted sm:p-8`}>{article.paragraphs.map(p => <p key={p}>{p}</p>)}<Link to={`/${article.game}`} className={primary}>Перейти к покупке <Icon name="arrow" size={16}/></Link></div></article>
  else body = <div className="space-y-4"><PageHead eyebrow="LOOTSAFE" title={path.startsWith('/orders/') ? 'Заказ не найден' : 'Страница не найдена'} detail={path.startsWith('/orders/') ? 'Демозаказы доступны только в браузере, где они созданы.' : 'Проверьте адрес или вернитесь в каталог.'}/><Link to="/#catalog" className={primary}>Открыть каталог</Link></div>
  return <div className="flex min-h-screen flex-col"><Header count={active}/><main className={`${wrap} flex-1 pt-6 sm:pt-8`}>{body}</main><Footer/></div>
}
