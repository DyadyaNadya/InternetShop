import '../styles/Modal.css'
import { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { fetchFavorites } from '../Api'

export default function Modal({Open, Close, modalType, setModalType, favoritePrompt = false}) {
    const [email, setEmail] = useState('')
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [notice, setNotice] = useState('')
    const [pending, setPending] = useState(false)
    const [favoriteCars, setFavoriteCars] = useState([])
    const [favoriteStatus, setFavoriteStatus] = useState('loading')
    const {isAuth, setUser, setIsAuth} = useContext(AuthContext)
    const dialogRef = useRef(null)

    // Загружаем актуальное избранное при каждом открытии окна.
    useEffect(() => {
        if (!isAuth || !Open || modalType !== 'favorite') return
        let active = true
        setFavoriteStatus('loading')
        fetchFavorites().then(cars => {
            if (active) { setFavoriteCars(cars); setFavoriteStatus('ready') }
        }).catch(() => { if (active) setFavoriteStatus('error') })
        return () => { active = false }
    }, [isAuth, Open, modalType])

    // Возвращаем фокус вызывающей кнопке и удерживаем его внутри открытого диалога.
    useEffect(() => {
        if (!Open) return
        const previous = document.activeElement
        const dialog = dialogRef.current
        dialog?.querySelector('input, button, a')?.focus()
        const onKeyDown = event => {
            if (event.key === 'Escape') { event.preventDefault(); Close(); return }
            if (event.key !== 'Tab') return
            const controls = Array.from(dialog.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href]'))
            if (!controls.length) return
            const first = controls[0], last = controls[controls.length - 1]
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => { document.removeEventListener('keydown', onKeyDown); previous?.focus() }
        // Смена типа окна не должна возвращать фокус за пределы диалога.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [Open])

    useEffect(() => { if (!Open) { setMessage(''); setNotice(''); setPassword('') } }, [Open])
    const switchMode = mode => { setMessage(''); setNotice(''); setModalType(mode) }

    // Поля остаются заполненными при ошибке; закрываем окно только после успешного входа.
    async function submit(event) {
        event.preventDefault()
        setMessage(''); setNotice(''); setPending(true)
        try {
            if (modalType === 'register') {
                await axios.post('http://localhost:5010/api/user/registration', {email: email.trim(), login: login.trim(), password})
                setPassword(''); setModalType('login'); setNotice('Аккаунт создан. Теперь войдите с вашим логином и паролем.')
            } else {
                const {data} = await axios.post('http://localhost:5010/api/user/login', {login: login.trim(), password})
                localStorage.setItem('userId', data.user.id)
                localStorage.setItem('login', data.user.login)
                localStorage.setItem('accessToken', data.accessToken)
                localStorage.setItem('refreshToken', data.refreshToken)
                setUser(data.user); setIsAuth(true); setPassword(''); Close()
            }
        } catch (error) {
            if (!error.response) setMessage('Не удалось связаться с сервером. Проверьте подключение и попробуйте снова.')
            else if (modalType === 'login' && [400, 401].includes(error.response.status)) setMessage('Неверный логин или пароль. Попробуйте ещё раз.')
            else if (modalType === 'register' && error.response.status === 400) setMessage(error.response.data?.message || 'Проверьте введённые данные.')
            else setMessage('Не удалось выполнить запрос. Попробуйте ещё раз.')
        } finally { setPending(false) }
    }

    function logout() {
        ;['userId', 'login', 'accessToken', 'refreshToken'].forEach(key => localStorage.removeItem(key))
        setUser(null); setIsAuth(false); Close()
    }

    if (!Open) return null
    const title = {favorite: 'Избранное', login: 'Войти в аккаунт', register: 'Регистрация', logout: 'Выход из аккаунта'}[modalType]
    if (!title) return null
    // Портал не даёт карточке с overflow и анимацией обрезать диалог.
    return createPortal(
        <div className='modal-overlay' onClick={Close}>
            <div className='modal_window' role='dialog' aria-modal='true' aria-labelledby='modal-title' ref={dialogRef} onClick={event => event.stopPropagation()}>
                <div className='modal_header'><h2 id='modal-title'>{title}</h2><button type='button' className='modal_close' onClick={Close} aria-label='Закрыть окно'>×</button></div>
                <div className='modal_content'>
                    {modalType === 'favorite' && <div className='favorite-list'>
                        {favoriteStatus === 'loading' && <p role='status'>Загрузка избранного…</p>}
                        {favoriteStatus === 'error' && <p role='alert'>Не удалось загрузить избранное. Закройте окно и попробуйте снова.</p>}
                        {favoriteStatus === 'ready' && favoriteCars.length === 0 && <p>Пока здесь пусто. Нажмите на сердечко в карточке автомобиля, чтобы сохранить его.</p>}
                        {favoriteStatus === 'ready' && favoriteCars.map(car => <div className='favorite-item' key={car.id}><Link to={`/car/${car.id}`} onClick={Close}>{car.name}</Link></div>)}
                    </div>}
                    {(modalType === 'login' || modalType === 'register') && <form className='register-sign_form' onSubmit={submit}>
                        {favoritePrompt && <p className='form-hint'>Войдите, чтобы сохранять автомобили в избранное.</p>}
                        {notice && <p className='form-notice' role='status'>{notice}</p>}
                        {message && <p className='form-error' role='alert'>{message}</p>}
                        {modalType === 'register' && <label>Электронная почта<input type='email' name='email' autoComplete='email' required value={email} onChange={event => setEmail(event.target.value)} /></label>}
                        <label>Логин<input name='username' autoComplete='username' required value={login} onChange={event => setLogin(event.target.value)} /></label>
                        <label>Пароль<input type='password' name='password' autoComplete={modalType === 'login' ? 'current-password' : 'new-password'} required value={password} onChange={event => setPassword(event.target.value)} /></label>
                        <button className='modal_button' type='submit' disabled={pending}>{pending ? 'Подождите…' : modalType === 'login' ? 'Войти' : 'Зарегистрироваться'}</button>
                        <p>{modalType === 'login' ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}<button className='text-button' type='button' onClick={() => switchMode(modalType === 'login' ? 'register' : 'login')}>{modalType === 'login' ? 'Зарегистрироваться' : 'Войти'}</button></p>
                    </form>}
                    {modalType === 'logout' && <div className='logout'><p>Вы уверены, что хотите выйти из аккаунта?</p><div className='logout-button_section'><button className='modal_button' onClick={logout}>Выйти</button><button className='modal_button' onClick={Close}>Отмена</button></div></div>}
                </div>
            </div>
        </div>, document.body
    )
}
