import React from 'react'
import { Link } from 'react-router-dom'
import {ReactComponent as AddIcon} from '../assets/add.svg'
const AddBtn = () => {
  return (
    <Link to='/note/new' className='floating-button' >
    <AddIcon/>
    </Link>
  )
}

export default AddBtn