import React from "react";
import styles from './search_bar.module.css';

interface SearchBarProps {
	searchTerm: string;
	setSearchTerm: (term: string) => void;
	placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
	searchTerm,
	setSearchTerm,
	placeholder = "Search...",
}: SearchBarProps) => {
	return (
		<div className={styles.searchBarContainer}>
			<input
				type="text"
				placeholder={placeholder}
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
			/>
		</div>
	);
};