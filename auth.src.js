// auth.js 의 원본. 고친 뒤에는 npm i firebase esbuild 를 하고 아래로 다시 묶는다.
// npx esbuild auth.src.js --bundle --format=esm --minify --outfile=auth.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

// 웹 설정값은 비밀번호가 아니다. authDomain 은 구글 로그인 창에 보이는 주소다
const auth = getAuth(initializeApp({ apiKey: 'AIzaSyAH3m-5AOpT_DOkaWR9Wahhe3JTNOlhMps', authDomain: 'how-devotion.web.app', projectId: 'how-devotion', appId: '1:203298915685:web:c8a68cee73b3db69d08d8c' }));
const google = new GoogleAuthProvider();
google.setCustomParameters({ prompt: 'select_account' });

export const user = async () => { await auth.authStateReady(); return auth.currentUser; };
export const login = () => signInWithPopup(auth, google);
export const logout = () => signOut(auth);
export const token = () => auth.currentUser.getIdToken();
