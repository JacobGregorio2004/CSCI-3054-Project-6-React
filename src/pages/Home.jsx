import AuthForm from '../components/AuthForm';

function Home() {
    return(
        <>
        <section>
            <h2 className="subheading-format">
                Welcome to Instrument Explorer!
            </h2>

            <p className="index-format">
                Do you or anyone you know want to learn an instrument? Great!
            </p>

            <p className="index-format">
                This website makes choosing that instrument a breeze!
                We offer many features including:
            </p>

            <ul>
                <li>
                    A wide variety of popular musical instruments to 
                    learn about and choose from.
                </li>
                <li>
                    An easy to navigate website, making selection
                    less tedious for a beginner musician.
                </li>
                <li>
                    Even an instrument buying guide to help after
                    you've made your decision!
                </li>
            </ul>
        </section>

        <section>
            <h2 className="subheading-format">
                Your Account
            </h2>

            <p>
                Log in or create an account to explore the website!
            </p>

            <div className="auth-panel">
                <AuthForm />
            </div>
        </section>
    </>
    );
}

export default Home;