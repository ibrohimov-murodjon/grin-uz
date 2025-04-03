'use client'
import { createContext, useContext, useState } from 'react'
import { useEffect } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light')
  const [imgColor, setImgColor] = useState(false)

  const changeTheme = (themeName) => {
    setCurrentTheme(themeName)
  }

  useEffect(() => {
    setImgColor(currentTheme !== 'light')
  }, [currentTheme])

  const themes = {
    blue: {
      name: 'Голубая',
      background: '#001529',
      text: '#ffffff',
      sidebar: '#001529',
      btnColor: '#29D9E3'
    },
    light: {
      name: 'Светлая',
      background: '#F4F6F8',
      text: '#000000',
      sidebar: '#ffffff',
      btnColor: '#0499F5'
    },
    purple: {
      name: 'Тёмная',
      background: '#001529',
      text: '#ffffff',
      sidebar: '#001529',
      btnColor: '#D453EB'
    },
    
    red: {
      name: 'Зелёная',
      background: '#001529',
      text: '#ffffff',
      sidebar: '#001529',
      btnColor: '#F51D52'
    }
  }


  return (
    <ThemeContext.Provider value={{ currentTheme, changeTheme, themes, imgColor, setImgColor }}>
      <div style={{
        '--background-color': themes[currentTheme].background,
        '--text-color': themes[currentTheme].text,
        '--sidebar-bg': themes[currentTheme].sidebar,
        '--button-color': themes[currentTheme].btnColor
}}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)