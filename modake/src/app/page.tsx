import Image from 'next/image'

export default function Home() {
    return (
        <main>
            <div id="section-1">
                <div>
                    <h1>
                <span id="main__title">
                    The all-in-one tool for <br/>
                    <span id="main__text-below">money and diary</span>
                </span>
                    </h1>
                    <sub>
                        Sure, it’s a money management tool💵. But there’s also dairy, notes, backlinks, and more - to
                        help you
                        stay organized, and control your life.
                    </sub>

                    {/* Button Go to app between page */}
                    <div>
                        <button id="main__btn--try" className="btn--blue">
                            Go to app
                        </button>
                    </div>

                    <div id="main-img-container">
                        <div id="main-img-landing-page">
                            <div id="shadow-back">
                            </div>
                            <Image id="img-main-landing"
                                   src="https://www.remnote.com/assets/landing-page/main/landing-main.webp"
                                   alt="RemNote"
                                   width={500}
                                   height={500}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
