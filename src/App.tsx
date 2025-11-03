import React from 'react'
import API from './api/api'
// import Card from './Home'
// import image from "./assets/Throwback Thursday.jpeg"

const App:React.FC = () => {
 return (
 <>
 {/* <Card 
 title='Products'
 description='This Products are for sale'
 category='Shoes'
 price='38,000'
 image={image}
 /> */}
 <API/>
 </>
 )
}

export default App