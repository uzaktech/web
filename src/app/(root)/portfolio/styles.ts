"use client";

import styled from "styled-components";
import { rgba } from "@/styles";

export const KzBackground = styled.div`
	height: 100%;
	max-height: 370px;
	grid-column: 2;
	grid-row: 1;
	width: fit-content;
	transform: translate(-100%, 0);
	position: relative;
	z-index: auto;

	&::after 
	{
		content: '';
		display: none;
		position: absolute;
		height: 50%;
		aspect-ratio: 1;
		inset: 0 0;
		border-radius: 50%;
		box-shadow: 3px 3px 90px 70px  white;
		opacity: 0.4;
		z-index: -1;
		background-color: white;
	}

	@media (max-width: 1230px)
	{
		&::after 
		{
			display: flex;
		}	
	}
	
	@media (max-width: 900px) 
	{
		grid-row: 2;
		grid-column: 2;
		transform: translate(-100%, 0);
		inset: 0 0;
		position: absolute;
		
		&::after 
		{
			display: none;
		}	
	}

	@media (max-width: 500px) 
	{
		grid-row: 2;
		grid-column: 2;
		transform: translate(-100%, 0);
		max-height: 330px;
		position: absolute;
		inset: 0 0;
	}
	
	@media (max-width: 440px) 
	{
		grid-row: 1;
		margin-inline-start: 100%;
		grid-column: 2;
		
		&::after 
		{
			display: flex;
		}	
	}
`;

export const KzBackgroundImg = styled.img`
	height: 100%;
	z-index: -1;
	user-select: none;
	-webkit-user-drag: none;
	opacity: 0.07;
	//filter: drop-shadow(1px 1px 0 white) drop-shadow(3px 3px 1px ${(p) => rgba(p.theme.colors.boxShadow, 0.4)});
`;

export const KzBackgroundAbbr = styled.abbr`
	position: absolute;
	inset: 0 0;
	z-index: 2;
	height: 100%;
	width: 100%;
	cursor: help;
`;

export const HeroImage = styled.img`
	max-width: 100%;
	aspect-ratio: 1;
	object-fit: cover;
	image-rendering: optimizeQuality;
	outline: solid 1px ${(p) => p.theme.colors.boxShadow};
	object-fit: cover;
	object-position: 0 79%;

	@media (max-width: 500px) 
	{
		max-width: 230px;
	}
`;

export const HeroImageBox = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	min-width: 300px;
	min-height: 300px;
	max-width: 300px;
	max-height: 300px;
	position: relative;
	aspect-ratio: 1;
	padding: 9px;
	overflow: visible !important;
	
	@media (max-width: 500px) 
	{
		width: 250px;
		height: 250px;
		min-width: auto;
		min-height: auto;
		max-width: 100%;
		max-height: none;
		flex-shrink: 0;
		overflow: visible;
	}
`;