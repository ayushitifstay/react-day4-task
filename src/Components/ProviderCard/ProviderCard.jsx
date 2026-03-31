import React, { useState } from 'react'
import styles from './ProviderCard.module.css'

const ProviderCard = ({provider}) => {
    const [reviewCount, setReviewCount] = useState(null)
    const [loadingReviews, setLoadingReviews] = useState(false)
    const loadReviews = async()=>{
        setLoadingReviews(true)
        try{
            const res=await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${provider.id}`)
            const data=await res.json()
            setReviewCount(data.length)
        }
        catch{
            console.log("Error Fetching Reviews")
        }
        finally{
            setLoadingReviews(false)
        }
    }
    
  return (
    <div className={styles.card}>
      <h3>{provider.name}</h3>
      <p>Username: {provider.username}</p>
      <p>Email: {provider.email}</p>
      <p>City: {provider.city}</p>
      <p>Phone: {provider.phone}</p>
      <p>{provider.id%2===0?"Veg":"Non-Veg"}</p>

    <div className={styles.reviewSection}>
      {loadingReviews?(<p className={styles.loadingText}>Loading...</p>):reviewCount!==null? (<p className={styles.reviewText}>{reviewCount} Reviews</p>):(
          <button className={styles.reviewBtn} onClick={loadReviews}>Load Review</button>
      )}
    </div>
    </div>
  )
}

export default ProviderCard
