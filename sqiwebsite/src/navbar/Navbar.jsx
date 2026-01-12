import './navbar.css'
function Navbar() {
    return(
        <>
            <nav>
                <div className="logo"><img src="https://edu.sqi.ng/wp-content/uploads/2019/01/co.jpg" alt="" /></div>
                <div className="navlink">
                    <li>About <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#283c98"><path d="M480-345 240-585l56-56 184 183 184-183 56 56-240 240Z"/></svg></li>
                    <li>Programmes <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#283c98"><path d="M480-345 240-585l56-56 184 183 184-183 56 56-240 240Z"/></svg></li>
                    <li>Admissions <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#283c98"><path d="M480-345 240-585l56-56 184 183 184-183 56 56-240 240Z"/></svg></li>
                    <li>E-Portal <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#283c98"><path d="M480-345 240-585l56-56 184 183 184-183 56 56-240 240Z"/></svg></li>
                    <li>SQI Schoolarship </li>
                    <li>News</li>
                    <li>Contact</li>
                </div>
                <div className="harmburger">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#283c98"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
                </div>
            </nav>
        </>
    )
    
}
export default Navbar