import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../firebase/firebase.config';

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();
//for getting the email in github login
gitHubProvider.addScope("user:email");

const Login = () => {


    const [user, setUser] = useState(null)

    const handleSignIn = () => {
        //   console.log("Google button clicked");  
        signInWithPopup(auth, googleProvider)
        .then(result => {
            console.log(result.user);
            setUser(result.user)
        })
        .catch(error => {
            console.log(error);
        })
    }

    const handleGitHubSignIn = () =>{
        signInWithPopup(auth, gitHubProvider)
        .then(result => {
            console.log(result.user)
            const loggedInUser = result.user; 
            if(!loggedInUser.email){
              if(loggedInUser.providerData){
                const gitProvider = loggedInUser.providerData.find(p => p.providerId === "github.com")
                 if(gitProvider && gitProvider.email){
                    loggedInUser.email = gitProvider.email;
                    
                 }
              }  
            }
            setUser(result.user)
        })
        .catch(error => {
            console.log(error)
        })
    }

    const handleSignOut = () =>{
        signOut(auth)
        .then(()=>{
            console.log("SignOut Done")
            setUser(null)
        })
        .catch(error => {
            console.log(error);
        })
    }
    return (
        <div>
            <h2>Please Log In</h2>
            
            

            {
                user ?  <button onClick={handleSignOut}>SignOut</button> : <>
                <button onClick={handleSignIn}>Sign In With Google</button>
                <button onClick={handleGitHubSignIn}>Sign In With GitHub</button>
                </>
            }
            {user &&<div>
                <h3>{user.displayName}</h3>
                <h2>{user.email}</h2>
                <img src={user.photoURL} alt="" />
            </div>}
        </div>
    );
};

export default Login;