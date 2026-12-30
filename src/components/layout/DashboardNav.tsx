'use client'

import type { UserRole } from '@/types'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { logoutUser } from '@/actions/auth'
import { NotificationBell } from '@/components/layout/NotificationBell'
import type { NotificationItem } from '@/actions/notifications'
import { PIXEL_BUTTON_SECONDARY } from '@/lib/theme'

const SIDEBAR_COLLAPSED_KEY = 'dersolab-sidebar-collapsed'
const SIDEBAR_WIDTH = 224

const SIDEBAR_LINK_BASE = 'block w-full px-3 py-2 rounded-lg border border-transparent text-sm font-bold text-left transition-all duration-300'
const SIDEBAR_LINK_INACTIVE = `${SIDEBAR_LINK_BASE} bg-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5`

function getActiveLinkClass(role: string) {
  if (role === 'instructor' || role === 'admin') {
    return `${SIDEBAR_LINK_BASE} bg-blue-500/20 border-blue-500/30 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]`
  }
  if (role === 'parent') {
    return `${SIDEBAR_LINK_BASE} bg-emerald-500/20 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]`
  }
  return `${SIDEBAR_LINK_BASE} bg-orange-500/20 border-orange-500/30 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.15)]`
}

function getLogoTextClass(role: string) {
  if (role === 'instructor' || role === 'admin') return 'from-blue-400 to-cyan-400'
  if (role === 'parent') return 'from-emerald-400 to-teal-400'
  return 'from-orange-400 to-amber-400'
}

interface DashboardNavProps {
  role: UserRole
  offersFreeTrial?: boolean
  notifications: NotificationItem[]
}

const NAV_ITEMS: Record<string, { href: string; label: string; badge?: string }[]> = {
  student: [
    { href: '/dashboard/student', label: 'Genel Bakış' },
    { href: '/dashboard/student/bookings', label: 'Derslerim' },
    { href: '/lab', label: 'L.A.B. Deneyleri', badge: '3D' },
    { href: '/testler', label: 'Konu Testleri & Deneme', badge: 'Yeni' },
    { href: '/dashboard/student/odaklanma', label: 'Odaklanma & Pomodoro', badge: 'Yeni' },
    { href: '/dashboard/student/ai-asistan', label: 'AI Soru Asistanı', badge: 'AI' },
    { href: '/dashboard/student/gunluk', label: 'Günlük & Ajanda' },
    { href: '/dashboard/student/netlerim', label: 'Net Takibi' },
    { href: '/hesaplama', label: 'Hedef & Net Simülatörü', badge: 'Yeni' },
    { href: '/dashboard/student/kocluk-formu', label: 'Koçluk Formu' },
    { href: '/dashboard/student/homework', label: 'Ödevlerim' },
    { href: '/dashboard/student/packages', label: 'Kredi Paketleri' },
    { href: '/instructors', label: 'Eğitmenler' },
    { href: '/kocluk', label: 'Koçluk' },
    { href: '/demo-ders', label: 'Hoş Geldin Paketi' },
    { href: '/dashboard/student/nasil-calisir', label: 'Nasıl Çalışır?' },
    { href: '/dashboard/student/settings', label: 'Ayarlar' },
  ],
  parent: [
    { href: '/dashboard/parent', label: 'Öğrencilerim' },
    { href: '/lab', label: 'L.A.B.' },
    { href: '/testler', label: 'Konu Testleri', badge: 'Yeni' },
    { href: '/dashboard/parent/paketler', label: 'Paketler' },
    { href: '/dashboard/parent/settings', label: 'Ayarlar' },
  ],
  instructor: [
    { href: '/dashboard/instructor', label: 'Derslerim' },
    { href: '/dashboard/instructor/ogrencilerim', label: 'Öğrencilerim' },
    { href: '/lab', label: 'L.A.B.' },
    { href: '/testler', label: 'Konu Testleri', badge: 'Yeni' },
    { href: '/dashboard/instructor/homework', label: 'Ödevler' },
    { href: '/dashboard/instructor/availability', label: 'Ajanda' },
    { href: '/dashboard/instructor/profile', label: 'Profilim' },
    { href: '/dashboard/instructor/odemeler', label: 'Ödemelerim' },
    { href: '/dashboard/instructor/settings', label: 'Ayarlar' },
    { href: '/dashboard/instructor/nasil-calisir', label: 'Nasıl Çalışır?' },
  ],
  admin: [
    { href: '/dashboard/admin', label: 'Genel Bakış' },
    { href: '/social', label: 'Sosyal Medya Ajanı', badge: 'AI Studio' },
    { href: '/lab', label: 'L.A.B.' },
    { href: '/testler', label: 'Konu Testleri', badge: 'Yeni' },
    { href: '/dashboard/admin/users', label: 'Kullanıcılar' },
    { href: '/dashboard/admin/instructors', label: 'Eğitmen Onayları' },
    { href: '/dashboard/admin/packages', label: 'Paketler' },
    { href: '/dashboard/admin/odemeler', label: 'Eşleşmeyen Ödemeler' },
    { href: '/dashboard/admin/muhasebe', label: 'Muhasebe' },
    { href: '/dashboard/admin/notifications', label: 'Bildirim Gönder' },
  ],
}

export function DashboardNav({ role, offersFreeTrial, notifications }: DashboardNavProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setCollapsed(localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1')
    setHasMounted(true)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? '1' : '0')
      return next
    })
  }

  // Talep havuzunda yalnızca tanışma dersi var; sayfayı yalnızca tanışma
  // dersi veren eğitmenler görüyor.
  const instructorItemsWithDemo = offersFreeTrial
    ? [...NAV_ITEMS.instructor, { href: '/dashboard/instructor/demo-talepleri', label: 'Hoş Geldin Talepleri' }]
    : NAV_ITEMS.instructor

  // Admin hesabı genelde aynı zamanda aktif bir eğitmen de olduğu için
  // (sahibinin kendi hesabı gibi) admin menüsünün altında eğitmen
  // sekmeleri de gösteriliyor, aralarına bir ayraç konuyor.
  const items = role === 'admin'
    ? [...NAV_ITEMS.admin, ...instructorItemsWithDemo]
    : role === 'instructor' ? instructorItemsWithDemo : NAV_ITEMS[role] ?? []

  const dividerIndex = role === 'admin' ? NAV_ITEMS.admin.length : -1

  const mascotSrc = '/dersolab-mark.svg'

  return (
    <>
      {/* Mobil: üst bar + hamburger */}
      <nav className="flex md:hidden items-center justify-between gap-2 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menüyü aç"
            className="p-1 hover:scale-105 transition-transform"
          >
            <img src={mascotSrc} alt="" className="h-8 w-8 object-contain drop-shadow-md" />
          </button>
          <Link href="/dashboard">
            <div className="flex items-center gap-2 group">
              <span className="font-black text-white text-lg tracking-tight">Derso<span className={`text-transparent bg-clip-text bg-gradient-to-r ${getLogoTextClass(role)}`}>Lab</span></span>
            </div>
          </Link>
        </div>
        <NotificationBell initialNotifications={notifications} role={role} />
      </nav>

      {/* Mobil: kayan menü (drawer) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[80vw] flex flex-col border-r border-white/10 bg-[#0a0a0a] px-4 py-5 transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between mb-6 shrink-0">
          <Link href="/dashboard">
            <div className="flex items-center gap-2 group">
              <img src={mascotSrc} alt="" className="h-7 w-7 object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
              <span className="font-black text-white text-xl tracking-tight">Derso<span className={`text-transparent bg-clip-text bg-gradient-to-r ${getLogoTextClass(role)}`}>Lab</span></span>
            </div>
          </Link>
          <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Menüyü kapat" className="p-1">
            <X className="h-5 w-5 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 flex flex-col gap-2 overflow-y-auto gizli-kaydirma">
          {items.map((item, i) => {
            const isActive = item.href === '/lab' ? pathname.startsWith('/lab') : pathname === item.href
            return (
              <div key={item.href}>
                {i === dividerIndex && <div className="my-2 border-t border-white/10" />}
                <Link
                  href={item.href}
                  className={`${isActive ? getActiveLinkClass(role) : SIDEBAR_LINK_INACTIVE} flex items-center justify-between gap-1.5`}
                >
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-teal-400/20 text-pink-300 border border-pink-500/30 shrink-0">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </div>
            )
          })}
        </div>
        <div className="pt-4 mt-4 border-t border-white/10 shrink-0">
          <form action={logoutUser}>
            <button type="submit" className={`${PIXEL_BUTTON_SECONDARY} w-full px-3 py-1.5 text-xs`}>Çıkış Yap</button>
          </form>
        </div>
      </div>

      {/* Masaüstü: sol menü (açılıp kapanabilir) */}
      <aside
        className={`hidden md:flex md:flex-col md:shrink-0 md:min-w-0 md:sticky md:top-0 md:h-screen md:overflow-hidden border-r border-white/10 bg-[#0a0a0a]/50 backdrop-blur-xl py-5 ${hasMounted ? 'transition-[width,padding] duration-300 ease-in-out' : ''}`}
        style={{
          width: collapsed ? 0 : SIDEBAR_WIDTH,
          flexBasis: collapsed ? 0 : SIDEBAR_WIDTH,
          flexGrow: 0,
          flexShrink: 0,
          paddingLeft: collapsed ? 0 : 16,
          paddingRight: collapsed ? 0 : 16,
        }}
      >
        <div className="flex flex-col h-full" style={{ width: SIDEBAR_WIDTH - 32 }}>
          <Link href="/dashboard" className="mb-6 block shrink-0">
            <div className="flex items-center gap-2 group">
              <img src={mascotSrc} alt="" className="h-7 w-7 object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
              <span className="font-black text-white text-xl tracking-tight">Derso<span className={`text-transparent bg-clip-text bg-gradient-to-r ${getLogoTextClass(role)}`}>Lab</span></span>
            </div>
          </Link>

          <div className="flex-1 flex flex-col gap-2 overflow-y-auto gizli-kaydirma">
            {items.map((item, i) => {
              const isActive = item.href === '/lab' ? pathname.startsWith('/lab') : pathname === item.href
              return (
                <div key={item.href}>
                  {i === dividerIndex && <div className="my-2 border-t border-white/10" />}
                  <Link
                    href={item.href}
                    className={`${isActive ? getActiveLinkClass(role) : SIDEBAR_LINK_INACTIVE} flex items-center justify-between gap-1.5`}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-teal-400/20 text-pink-300 border border-pink-500/30 shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-white/10 shrink-0">
            <NotificationBell initialNotifications={notifications} role={role} panelPosition="up" />
            <form action={logoutUser}>
              <button type="submit" className={`${PIXEL_BUTTON_SECONDARY} px-3 py-1.5 text-xs`}>Çıkış Yap</button>
            </form>
          </div>
        </div>
      </aside>

      <button
        type="button"
        onClick={toggleCollapsed}
        aria-label={collapsed ? 'Menüyü aç' : 'Menüyü kapat'}
        className={`hidden md:flex fixed top-24 z-30 h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] ${hasMounted ? 'transition-[left] duration-300 ease-in-out' : ''}`}
        style={{ left: collapsed ? 12 : SIDEBAR_WIDTH - 20 }}
      >
        <img
          src={mascotSrc}
          alt=""
          className={`h-8 w-8 object-contain drop-shadow-md transition-opacity ${collapsed ? 'opacity-45' : 'opacity-100'}`}
        />
      </button>
    </>
  )
}
