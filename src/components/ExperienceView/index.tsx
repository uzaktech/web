"use client";

import * as tx from "@/styles/primitive/text";
import * as wp from "@/styles/primitive/wrapper";
import { Link } from "../Link";
import { AnimatedBox } from "../AnimatedBox";
import { experiences, ExperiencesType } from "@/data";
import { Fragment } from "react/jsx-runtime";
import { Stack } from "../Stack";
import { useState } from "react";
import { ShrinkWrapper } from "../ShrinkWrapper";
import { useLocale, useTranslations } from "next-intl";
import { dateLocales, Locale } from "@/i18n/config";
import { defaultTheme, rgba } from "@/styles";

export const ExperienceView = () => {
	return (
		<wp.UlCol $gap="13px" $listStyle="none">
			{experiences.map((e, i) => (
				<ExperienceBox e={e} key={i} />
			))}
		</wp.UlCol>
	);
};

const ExperienceBox = ({e}: {e: ExperiencesType}) => {
	const [expanded, setExpanded] = useState<boolean>(false);
	const t = useTranslations("experienceData");
	const locale = useLocale();

	const expand = () => setExpanded(!expanded);

	const title = e.id ? t(`${e.id}.title`) : e.title;
	const category = e.id ? t(`${e.id}.category`) : e.category;
	const description = e.id 
		? [t(`${e.id}.p1`), ...(e.id == "youbloom" ? [t(`${e.id}.p2`)] : [])] 
		: e.description;

	const dateLocale = dateLocales[locale as Locale] ?? "en-US";
	const presentText = t("present");
	const moreText = t("more");
	const lessText = t("less");

	const keyContributions = e.id ? {
		title: t(`${e.id}.keyContributions.title`),
		list: t(`${e.id}.keyContributions.list`).split("\n")
	} : null;

	const formatDuration = (totalMonths: number) => {
		//const formatter = new Intl.DurationFormat(dateLocale, { style: "long" });

		//return formatter.format({years: Math.floor(totalMonths / 12), months: totalMonths % 12});
		//not supported

		const years = Math.floor(totalMonths / 12);
		const months = totalMonths % 12;

		const translations = {
			year: [t("duration.year"), t("duration.years")],
			month: [t("duration.month"), t("duration.months")]
		};

		const parts = [];

		if (years > 0) {
			parts.push(`${new Intl.NumberFormat(dateLocale ?? "en-US").format(years)} ${translations.year[years === 1 ? 0 : 1]}`);
		}

		if (months > 0) {
			parts.push(`${new Intl.NumberFormat(dateLocale ?? "en-US").format(months)} ${translations.month[months === 1 ? 0 : 1]}`);
		}

		return parts.join(", ") || `${new Intl.NumberFormat(dateLocale ?? "en-US").format(1)} ${translations.month[0]}`;
	}

	return (
		<AnimatedBox 
			as="li"
			animationView="intersection" 
			options={{
				oneTimeLoad: true,
				intersectionMarginPreset: "medium"
			}} 
			boxStyle={{$padding: `0 0 ${expanded ? "0px" : "4px"}`, $gap: "9px", $transition: "all .3s ease-in"}}
		>
			<wp.Col $pad={`13px 17px 0`}>
				{/* Header */}
				<wp.Col $gap="3px 13px">
					<wp.Row $fWrap="wrap" $jc="space-between" $ai="center" $gap="0 9px">
						<wp.Row $gap="7px" $ai="center">
							<tx.P $size="xviii" $weight="450">{title}</tx.P>

							<tx.Span $size="xv" $margin="3px 0 0" $uSelect="none" $weight="500" $opc={0.5}>/</tx.Span>

							<tx.Span $wSpace="nowrap">
								<Link poserStyle onClick={expand} $size="xvi" $opc={0.4} $uSelect="none">{expanded == true ? lessText : moreText}</Link>
							</tx.Span>
						</wp.Row>
						
						<tx.P $size="xv" $opc={0.5} $weight="500">{category}</tx.P>
					</wp.Row>

					<wp.Row $gap="3px" $fWrap="wrap" $jc="space-between">
						{e.dateRange && 
							<tx.Span $italic $opc={0.4} $weight="450" $size="xvii">
								{`${e.dateRange.start.toLocaleString(dateLocale, { month: 'short' })} ${e.dateRange.start.getFullYear()}`}
								{" - "}	
								{!e.dateRange.end ? presentText : `${e.dateRange.end.toLocaleString(dateLocale, { month: 'short' })} ${e.dateRange.end.getFullYear()}`}
								<tx.Span $size="xv" $margin="0 7px 0" $uSelect="none" $weight="500" $opc={0.5}>·</tx.Span>

								{formatDuration(
									(((e.dateRange.end ?? new Date()).getFullYear() - e.dateRange.start.getFullYear()) * 12) + 
									((e.dateRange.end ?? new Date()).getMonth() - e.dateRange.start.getMonth())
								)}
							</tx.Span>
						}
					</wp.Row>
				</wp.Col>
			</wp.Col>
			
			<ShrinkWrapper 
				opened={expanded == true}
				$dSize={["100%", undefined]}
				$minSize={["100%", undefined]}
				$maxSize={["100%", undefined]}
				starterW="100%"
				starterOpc={0}
				hiddenOnZero
			>
				{/* Information Column */}
				<wp.Col $pad="0 17px 13px" $gap="13px" $dSize={["100%", undefined]}>
					{description.map((m, i) => 
						<tx.P $maxWidth="47rem" $opc={0.7} $margin={`${i == 0 ? "1px" : "0"} 0 ${i == description.length ? "3px" : "0"}`} $wSpace="pre-line" key={i}>
							{m}
						</tx.P>
					)}
					{keyContributions && 
						<wp.UlCol $maxSize={["47rem", undefined]}>
							<tx.Span $opc={0.8} $margin="0 0 1px" $wSpace="pre-line" $weight="450">
								{keyContributions.title}
							</tx.Span>

							{keyContributions.list.map((l, i) => 
								<wp.Li key={i} $margin="3px 0 0" $overflow="hidden">
									<tx.Span $margin="0 3px 0 7px" $opc={0.8} $weight="550" $size="xvi" $uSelect="none"> {">"} </tx.Span>
									<tx.Span $opc={0.7} $wSpace="pre-line">
										{l}
									</tx.Span>
								</wp.Li>
							)}
						</wp.UlCol>
					}

					{e.links && 
						<wp.Row $gap="3px 9px" $fWrap="wrap" $pad="0px 0 0">
							{e.links.map((l, i) => (
								<Fragment key={i}>
									{i != 0 && 
										<tx.Span $uSelect="none" $cursor="default" $opc={.3}>/</tx.Span>
									}

									<Link href={l.url} target="_blank" poserStyle $opc={.9} $size="xvi">
										{l.label}
									</Link>
								</Fragment>
							))}
						</wp.Row>
					}
				</wp.Col>

				<wp.Division $orientation={1} $opc={1} />

				{/* Footer Card */}
				<wp.Row $jc="space-between" $pad="8px 17px" $gap="9px" $ai="center">
					<Stack justIcon list={e.stackLabels.map(a => {return {label: a, icon: true}})}/>
				</wp.Row>
			</ShrinkWrapper>
		</AnimatedBox>	
	);
};
