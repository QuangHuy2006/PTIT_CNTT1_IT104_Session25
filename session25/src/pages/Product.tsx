import { NavLink } from 'react-router-dom'

export default function Detail() {
  return (
    <nav>
      <NavLink to="/home" activeClassName="active" style={{textDecoration: "none", color: "black"}}>Home</NavLink>
      <NavLink to="/product" activeClassName="active" style={{textDecoration: "none", color: "black"}}>Product</NavLink>
      <NavLink to="/detail" activeClassName="active" style={{textDecoration: "none", color: "black"}}>Detail</NavLink>
      <br/>
      <span>Product</span>
    </nav>
  )
}
