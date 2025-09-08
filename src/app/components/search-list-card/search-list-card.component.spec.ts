import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchListCardComponent } from './search-list-card.component';

describe('SearchListCardComponent', () => {
  let component: SearchListCardComponent;
  let fixture: ComponentFixture<SearchListCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchListCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SearchListCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
