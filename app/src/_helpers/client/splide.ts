// @ts-expect-error TS7016: no declaration file is resolved for the package entry point
import * as runtime from '@splidejs/react-splide'
import type * as types from '../../../node_modules/@splidejs/react-splide/dist/types/index'

export const Splide = runtime.Splide as typeof types.Splide
export const SplideSlide = runtime.SplideSlide as typeof types.SplideSlide
