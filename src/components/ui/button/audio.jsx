'use client'
import { useRef } from 'react'
import { Button } from '.'

export default function AudioButton({ audio }) {
	const audioRef = useRef(null)

	const playAudio = () => {
		if (audioRef.current) {
			audioRef.current.play()
		}
	}

	if (!audio) {
		return (
			<p className='text-sm text-gray-500 italic'>
				Аудио нет для этого слова или ваш браузер его не поддерживает.
			</p>
		)
	}

	return (
		<div className='flex items-center gap-3'>
			<Button type='button' onClick={playAudio}>
				<span>🔊</span>
				<span>Произнести</span>
			</Button>

			{/* элемент audio не виден, используется только для воспроизведения */}
			<audio ref={audioRef} src={audio} preload='auto' />
		</div>
	)
}
