import styled from 'styled-components'
import { Navbar } from '../../components'
import Content from './Content'
import { memo } from 'react'
import { useAppSelector } from '../../hooks/store'

const Home = () => {
  const { backgroundColor, gradientEnabled, colors } = useAppSelector(state => state.wheel)
  
  // Create gradient background using selected background color and theme colors
  const getBackgroundStyle = () => {
    if (gradientEnabled) {
      // Convert hex to rgba with 0.3 opacity for the radial gradients
      const hexToRgba = (hex: string, alpha: number = 0.3) => {
        const r = parseInt(hex.slice(1, 3), 16)
        const g = parseInt(hex.slice(3, 5), 16)
        const b = parseInt(hex.slice(5, 7), 16)
        return `rgba(${r}, ${g}, ${b}, ${alpha})`
      }
      
      // Use up to 2 theme colors for the radial gradients
      const themeColors = colors.slice(0, 2)
      
      if (themeColors.length >= 2) {
        return `radial-gradient(at 0% 0%, ${hexToRgba(themeColors[0])} 0px, rgba(0, 0, 0, 0) 50%), radial-gradient(at 98% 1%, ${hexToRgba(themeColors[1])} 0px, rgba(0, 0, 0, 0) 50%), ${backgroundColor}`
      } else if (themeColors.length === 1) {
        return `radial-gradient(at 0% 0%, ${hexToRgba(themeColors[0])} 0px, rgba(0, 0, 0, 0) 50%), ${backgroundColor}`
      }
    }
    return backgroundColor
  }
  return (
    <HomeContainer backgroundStyle={getBackgroundStyle()}>
      <Navbar />
      <div className='grid h-[calc(100vh-63px)] w-full grid-cols-1 lg:grid-cols-5'>
        <Content />
      </div>
    </HomeContainer>
  )
}

const HomeContainer = styled.div<{ backgroundStyle: string }>`
  width: 100%;
  height: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${props => props.backgroundStyle};
  transition: background 0.3s ease;
`

export default memo(Home)
