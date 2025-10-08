'use client'


import { useState } from 'react'
import { autofiller } from '../utils/autofiller'

export const useSearch = ({ items, lengthFilters, initValue = '' }) => {
	const [inputValue, setInputValue] = useState(initValue)
	const [search, setSearch] = useState([])

	const handleChange = (val) => {
		setInputValue(val)

		if (val.length > 0) {
			setSearch(autofiller(val, items, lengthFilters))
		} else {
			setSearch([])
		}
	}

	const resetSearch = () => {
		setInputValue('')
		setSearch([])
	}

	return { inputValue, setInputValue, search, handleChange, resetSearch }
}
