import styles from './StoreFooter.module.css'

const links = ['Privacy Policy', 'Terms of Service', 'Contact Us', 'Shipping Info']

function StoreFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.logo}>ShopStream</p>
          <p className={styles.copy}>© {year} ShopStream Inc. All rights reserved.</p>
        </div>

        <ul className={styles.links}>
          {links.map((label) => (
            <li key={label}>
              <a href="#" className={styles.link}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default StoreFooter