import { createRouter, createWebHistory } from 'vue-router'
import { authApi } from '../services/authApi.js'
import UserList from '../views/UserList.vue'
import UserDetail from '../views/UserDetail.vue'
import Auth from '../views/Auth.vue'

const routes = [
  {
    path: '/auth',
    name: 'Auth',
    component: Auth,
    meta: { 
      requiresAuth: false,
      hideForAuth: true // Giriş yapmış kullanıcıları yönlendir
    }
  },
  {
    path: '/',
    name: 'UserList',
    component: UserList,
    meta: { 
      requiresAuth: true 
    }
  },
  {
    path: '/user/:id',
    name: 'UserDetail',
    component: UserDetail,
    meta: { 
      requiresAuth: true 
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/Profile.vue'),
    meta: { 
      requiresAuth: true 
    }
  },
  // Catch all 404
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guards
router.beforeEach((to, from, next) => {
  const isAuthenticated = authApi.isAuthenticated()
  
  // Eğer route authentication gerektiriyorsa
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Giriş yapmamış kullanıcıyı auth sayfasına yönlendir
    next({ name: 'Auth' })
    return
  }
  
  // Eğer kullanıcı giriş yapmışsa ve auth sayfasına gitmeye çalışıyorsa
  if (to.meta.hideForAuth && isAuthenticated) {
    // Ana sayfaya yönlendir
    next({ name: 'UserList' })
    return
  }
  
  // Normal işlem
  next()
})

// Navigation sonrası işlemler (opsiyonel)
router.afterEach((to, from) => {
  // Sayfa başlığını güncelle
  document.title = getPageTitle(to.name)
})

// Sayfa başlığı helper fonksiyonu
function getPageTitle(routeName) {
  const titles = {
    'Auth': 'Giriş Yap - User Management',
    'UserList': 'Kullanıcılar - User Management', 
    'UserDetail': 'Kullanıcı Detayı - User Management',
    'Profile': 'Profil - User Management'
  }
  
  return titles[routeName] || 'User Management'
}

export default router