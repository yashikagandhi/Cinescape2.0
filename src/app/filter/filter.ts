import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-filter',
  styleUrl: './filter.css',
  templateUrl: './filter.html',
})
export class Filter {

  selectedGenres: string[] = [];
  selectedLanguages: string[] = [];
  ratingSort: string = '';

  onGenreChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;

    if (checkbox.checked) {
      this.selectedGenres.push(checkbox.value);
    } else {
      this.selectedGenres = this.selectedGenres.filter(
        genre => genre !== checkbox.value
      );
    }
  }

  onLanguageChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;

    if (checkbox.checked) {
      this.selectedLanguages.push(checkbox.value);
    } else {
      this.selectedLanguages = this.selectedLanguages.filter(
        language => language !== checkbox.value
      );
    }
  }

  selectFilters(): void {

  this.filtersApplied.emit({
    genres: this.selectedGenres,
    languages: this.selectedLanguages,
    ratingSort: this.ratingSort
  });

}

  filtersApplied = output<{
    genres: string[];
    languages: string[];
    ratingSort: string;
  }>();

}
