import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NoteResponse, SaveNoteRequest } from '../../models/models';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './board.html',
  styleUrl: './board.css'
})
export class BoardComponent implements OnInit {
  notes: NoteResponse[] = [];
  currentNote: SaveNoteRequest = { title: '', content: '', color: '#FFFF88' };
  editingNoteId: number | null = null;

  constructor(
    private api: ApiService,
    private notif: NotificationService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() { this.loadNotes(); }

  loadNotes() {
    this.api.getNotes().subscribe(res => {
      this.notes = res;
      this.cdr.detectChanges();
    });
  }

  saveNote() {
    if (!this.currentNote.title.trim() || !this.currentNote.content.trim()) {
      this.notif.showAlert('Campos obligatorios', 'Por favor, completa el título y el contenido de la nota.', 'error');
      return;
    }

    if (this.editingNoteId) {
      this.api.updateNote(this.editingNoteId, this.currentNote).subscribe(() => {
        this.loadNotes();
        this.resetNoteForm();
      });
    } else {
      this.api.createNote(this.currentNote).subscribe(() => {
        this.loadNotes();
        this.resetNoteForm();
      });
    }
  }

  editNote(note: NoteResponse) {
    this.editingNoteId = note.id;
    this.currentNote = { title: note.title, content: note.content, color: note.color };
  }

  deleteNote(id: number) {
    this.notif.showConfirm(
      '¿Eliminar Nota?',
      'Esta acción no se puede deshacer.',
      () => {
        this.api.deleteNote(id).subscribe(() => {
          this.loadNotes();
          this.notif.showAlert('Eliminada', 'La nota fue borrada con éxito.', 'success');
        });
      }
    );
  }

  resetNoteForm() {
    this.editingNoteId = null;
    this.currentNote = { title: '', content: '', color: '#FFFF88' };
  }
}