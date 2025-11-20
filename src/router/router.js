import { createRouter, createWebHistory } from 'vue-router';
import Words from '../views/Words.vue';
// import New from '../views/New.vue';
import Show from '../views/Show.vue';
// import Edit from '../views/Edit.vue';
// import Test from '../views/Test.vue';

export default createRouter({
  history: createWebHistory(process.env.BASE_URL),
  linkActiveClass: 'active',
  routes: [
    { 
        path: '/',
        redirect: '/words'
    },
    {
        path: '/words',
        name: 'wordList',
        component: Words
    },
    // {
    //     path: '/words/new',
    //     name: 'new-word',
    //     component: New
    // },  
    {
        path: '/words/:id',
        name: 'showWord',
        component: Show
    },
    // {
    //     path: '/words/:id/edit',
    //     name: 'edit',
    //     component: Edit
    // },
    // {
    //     path: '/test',
    //     name: 'test',
    //     component: Test
    // }
  ]
});