// auth.js 의 원본. 고친 뒤에는 npm i firebase esbuild 를 하고 아래로 다시 묶는다.
// npx esbuild auth.src.js --bundle --format=esm --minify --outfile=auth.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

// 웹 설정값은 비밀번호가 아니다. 심방카드와 같은 Firebase 프로젝트에서 로그인만 빌려 쓴다
const auth = getAuth(initializeApp({ apiKey: 'AIzaSyC6hXewVPpBISjqrV4k391FeDF7qPYsTS0', authDomain: 'simbang-card.firebaseapp.com', projectId: 'simbang-card', appId: '1:1046743669578:web:45f0e57d69d207faf7bfb3' }, 'how-devotion'));
const google = new GoogleAuthProvider();
google.setCustomParameters({ prompt: 'select_account' });

export const user = async () => { await auth.authStateReady(); return auth.currentUser; };
export const login = () => signInWithPopup(auth, google);
export const logout = () => signOut(auth);
export const token = () => auth.currentUser.getIdToken();
