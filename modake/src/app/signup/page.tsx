import '../../../public/style-signup.css'

export default function SignUp() {
    return (
        <main className="form-center">
            <form>
                <img src="../../assets/white-remnote-logo.png" alt="logo" className="logo"/>
                    <h1>Create your RemNote account</h1>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email"/>
                    </div>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" placeholder="Enter your username"/>
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="Enter your password"/>
                    </div>
                    <button className="btn--blue btn--gray" id="btn-signup">Sign up</button>
                    <p className="small-text">Already have an account? <a href="../login/login.html">
                        Sign in.
                    </a></p>
            </form>
        </main>
    );
}