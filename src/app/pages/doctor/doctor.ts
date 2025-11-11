import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-doctor',
  imports: [RouterOutlet],
  templateUrl: './doctor.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Doctor {}
