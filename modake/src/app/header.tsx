import Link from "next/link";

function NavItem(
    {href, text}: { href: string, text: string }
) {
    return (
        <div className={
            'nav__item nav__button bg-[#3668FF] hover:bg-[#2156DB] text-white'
        }>
            <Link href={href}>
                {text}
            </Link>
        </div>
    );
}

export default function Header() {
    return (
        <nav>
            <div id="nav__container">
                <div id="nav-left" className="nav__item remnote-logo">
                    <a href="${this.hrefToHome}">
                        <img src="${this.getTrueSrc()}assets/modake-icon.svg" alt="RemNote Logo"/>
                    </a>
                </div>
                <div id="nav-right">
                    <div id="items-box" className="nav__main">
                        <div id="product"
                             className="nav__item nav__item--product nav__button">
                            Product
                            <i className="fa-solid fa-angle-down"></i>
                        </div>
                        <div id="product-dropdown" className="dropdown">
                            <div className="dropdown-content">
                                <p>Overview</p>
                                <p>Integrations</p>
                                <p>Modake Clipper</p>
                                <p>Feature Requests</p>
                                <p>Updates</p>
                            </div>
                        </div>

                        <NavItem href={'/blog'} text="Download"/>
                        <NavItem href={'/pricing'} text="Pricing"/>
                        <NavItem href={'/about'} text="Company"/>
                        <NavItem href={'/logout'} text="Logout"/>
                        <NavItem href={'/login'} text="Log in"/>
                    </div>
                    <NavItem href={'/app'} text="Go to app"/>
                    <NavItem href={'/login'} text="Log in"/>
                    <button id="signup-on-nav" className="btn--blue nav__item">
                        <a href="${this.hrefToSignUp}">Sign up</a>
                    </button>
                    <div id="burger" className="nav__item">
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                </div>
            </div>
        </nav>
    );
}