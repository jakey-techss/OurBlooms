import React, { useEffect, useState } from 'react'
import DB from '../../assets/09.png'
import SS from '../../assets/01.png'
import WG from '../../assets/02.png'
import CP from '../../assets/03.png'
import RS from '../../assets/04.png'
import MM from '../../assets/05.png'
import EL from '../../assets/06.png'
import SB from '../../assets/07.png'
import SW from '../../assets/08.png'
import Product from '../product/Product'
import styles from './Catalog.module.css'
import { supabase } from '../../supabaseClient'



const Catalog = () => {
  async function getData() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error(error.message);
      return;
    }
    console.log(data)
    setData(data)
  }
  useEffect(() => {
    getData()
  }, [])

  const [data, setData] = useState([]);
  console.log(data)
  return (
    <>
      {data.length > 0 ?
        <div className={styles.grid}>
          {data.map((item, index) => {
            return <Product title={item.title.toUpperCase()} cost={item.cost} img={item.img} key={item.id} />
          })}
        </div> :
        <div>Loading...</div>}
    </>

  )
}

export default Catalog