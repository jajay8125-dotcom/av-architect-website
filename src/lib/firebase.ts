import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDECOGsSR8bWUrZGHoRWC1XoZLfe3l2Poc",
  authDomain: "dogwood-anvil-z1ttq.firebaseapp.com",
  projectId: "dogwood-anvil-z1ttq",
  storageBucket: "dogwood-anvil-z1ttq.firebasestorage.app",
  messagingSenderId: "1002663198168",
  appId: "1:1002663198168:web:1a8d790cbaee3797f7c6ad",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
