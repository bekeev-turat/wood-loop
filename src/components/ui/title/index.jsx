import clsx from 'clsx'

import React from 'react'

import s from './Title.module.scss'

export function Title({ children, size = 'md-24', className }) {
	return <p className={clsx(s.title, s[size], className)}>{children}</p>
}
