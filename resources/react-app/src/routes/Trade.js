import React, { useRef, useLayoutEffect } from 'react';


export default function Trade() {
	const ref = useRef();

	useLayoutEffect (
		() => {
			const bowidget = document.createElement('script');
			bowidget.src = '//api.tradetoolsfx.com/bowidget/?key=a27b45ac-d1f5-4f29-8948-c0bbb198a207';

			ref.current && ref.current.appendChild(bowidget);
		},
		[ ref ]
	);



	return (
		<div ref={ ref } id="bowidget"></div>
	)
}