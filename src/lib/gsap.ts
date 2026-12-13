import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip, CustomEase)

ScrollTrigger.config({ ignoreMobileResize: true })

CustomEase.create('soft', '0.22, 1, 0.36, 1')
CustomEase.create('silk', '0.65, 0, 0.35, 1')

export const isMotion = () => document.documentElement.classList.contains('is-motion')

export const isMobile = () => window.matchMedia('(max-width: 820px)').matches

export { gsap, ScrollTrigger, SplitText, Flip }
