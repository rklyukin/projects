import { NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'

// Единая корпоративная шапка «Группа Лента» на всех страницах.
export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="ah-left">
        <Logo height={38} />
      </div>

      <nav className="ah-nav">
        <NavLink to="/survey/1"
          className={({ isActive }) => 'ah-pill ah-pill-orange' + (isActive ? ' active' : '')}>
          Пройти опрос
        </NavLink>
        <NavLink to="/" end
          className={({ isActive }) => 'ah-pill ah-pill-blue' + (isActive ? ' active' : '')}>
          Настройки опросов
        </NavLink>
      </nav>

      <div className="ah-right">
        <button className="ah-help" type="button">Нужна помощь</button>
        <div className="ah-user">
          <span className="ah-avatar">КР</span>
          <span className="ah-name">Клюкин Роман</span>
        </div>
      </div>
    </header>
  )
}
