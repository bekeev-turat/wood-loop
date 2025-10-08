import clsx from 'clsx'
import { Fragment, useState } from 'react'
import AudioButton from '../button/audio'

export function WordsTable({
	words,
	showDate = true,
	className,
	handleOpenModal,
}) {
	return (
		<table
			className={clsx(
				'border-2 rounded-xl w-full border-collapse overflow-hidden',
				className,
			)}
		>
			<thead className='bg-indigo-400 text-black'>
				<tr>
					{/* {showDate && (
						<th className='text-center text-base md:text-xl p-1 md:p-3'>
							Дата
						</th>
					)} */}
					<th className='text-center text-base md:text-xl p-1 md:p-3'>
						Английское слово
					</th>
					<th className='text-center text-base md:text-xl p-1 md:p-3'>
						Транскрипция
					</th>
					<th className='text-center text-base md:text-xl p-1 md:p-3'>
						Перевод
					</th>
					{showDate && (
						<th className='text-center text-base md:text-xl p-1 md:p-3'></th>
					)}
				</tr>
			</thead>
			<tbody>
				{words?.map((word, i) => (
					<TableRow word={word} key={word.id_word || i} showDate={showDate} />
				))}
			</tbody>
		</table>
	)
}

import React from 'react'

function TableRow({ word, index, showDate }) {
	const [isOpen, setIsOpen] = useState(false)

	return (
		<Fragment key={index}>
			<tr className='even:bg-[var(--color-1)] even:text-black dark:even:bg-[var(--color-dark-1)] dark:even:text-white'>
				{/* {showDate && (
								<td className='p-3 text-center'>{word.created_at}</td>
							)} */}
				<td className='text-center p-1 md:p-3 text-sm md:text-lg'>{word.en}</td>
				<td className='text-center p-1 md:p-3 text-sm md:text-lg'>
					{word.transcription}
				</td>
				<td className='text-center p-1 md:p-3 text-sm md:text-lg'>{word.ru}</td>
				{showDate && (
					<td className='text-center p-1 md:p-3 text-sm md:text-lg'>
						<button
							type='button'
							className='px-2 py-1 rounded-full hover:bg-indigo-200 dark:hover:bg-indigo-600 transition cursor-pointer'
							onClick={() => setIsOpen(!isOpen)}
						>
							›
						</button>
					</td>
				)}
			</tr>
			{isOpen && (
				<tr>
					<td className='text-center p-1 md:p-3 text-xs md:text-sm' colSpan='4'>
						<AudioButton audio={word.audio} />
					</td>
				</tr>
			)}
		</Fragment>
	)
}
