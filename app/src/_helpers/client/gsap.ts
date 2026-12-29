'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export const markGsapReady = () => document.documentElement.classList.add('gsap-ready')

export { gsap, ScrollTrigger, useGSAP }
