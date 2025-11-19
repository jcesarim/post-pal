import { Component, OnInit, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PostsService } from '../../../../core/services/posts.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Post, CreatePostDto, UpdatePostDto } from '../../../../core/models/post.interface';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss',
})
export class PostFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly postsService = inject(PostsService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly isEditMode = input<boolean>(false);
  readonly postId = input<number | null>(null);

  postForm!: FormGroup;
  loading = false;

  ngOnInit(): void {
    this.initForm();

    // Si estamos en modo edición, cargar los datos del post
    const routePostId = this.route.snapshot.paramMap.get('id');
    if (routePostId || this.postId()) {
      const id = routePostId ? parseInt(routePostId, 10) : this.postId() ?? 0;
      this.loadPost(id);
    }
  }

  private initForm(): void {
    this.postForm = this.fb.group({
      userId: [null, [Validators.required, Validators.min(1)]],
      title: ['', [Validators.required, Validators.minLength(3)]],
      body: ['', [Validators.required]],
    });
  }

  private loadPost(id: number): void {
    this.loading = true;
    this.postsService.getById(id).subscribe({
      next: (post: Post) => {
        this.postForm.patchValue({
          userId: post.userId,
          title: post.title,
          body: post.body,
        });
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        // El error ya es manejado por el interceptor
      },
    });
  }

  get userId() {
    return this.postForm.get('userId');
  }

  get title() {
    return this.postForm.get('title');
  }

  get body() {
    return this.postForm.get('body');
  }

  get isEditing(): boolean {
    const routePostId = this.route.snapshot.paramMap.get('id');
    return routePostId !== null || this.isEditMode();
  }

  get editModeLabel(): string {
    return this.isEditing ? 'Editar' : 'Crear';
  }

  get submitButtonLabel(): string {
    return this.isEditing ? 'Actualizar' : 'Crear';
  }

  onSubmit(): void {
    if (this.postForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.loading = true;

    const routePostId = this.route.snapshot.paramMap.get('id');
    const isEditing = routePostId !== null || this.isEditMode();

    if (isEditing) {
      const id = routePostId ? parseInt(routePostId, 10) : this.postId() ?? 0;
      this.updatePost(id);
    } else {
      this.createPost();
    }
  }

  private createPost(): void {
    const formValue = this.postForm.value as CreatePostDto;

    this.postsService.create(formValue).subscribe({
      next: () => {
        this.toastService.success('Publicación creada exitosamente');
        this.router.navigate(['/posts']);
      },
      error: () => {
        this.loading = false;
        // El error ya es manejado por el interceptor
      },
    });
  }

  private updatePost(id: number): void {
    const formValue = this.postForm.value as UpdatePostDto;

    this.postsService.update(id, formValue).subscribe({
      next: () => {
        this.toastService.success('Publicación actualizada exitosamente');
        this.router.navigate(['/posts']);
      },
      error: () => {
        this.loading = false;
        // El error ya es manejado por el interceptor
      },
    });
  }

  private markFormGroupTouched(): void {
    Object.keys(this.postForm.controls).forEach((key) => {
      const control = this.postForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.postForm.get(fieldName);

    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.errors['required']) {
      return `${this.getFieldLabel(fieldName)} es requerido`;
    }

    if (control.errors['minlength']) {
      const requiredLength = control.errors['minlength'].requiredLength;
      return `${this.getFieldLabel(fieldName)} debe tener al menos ${requiredLength} caracteres`;
    }

    if (control.errors['min']) {
      const minValue = control.errors['min'].min;
      return `${this.getFieldLabel(fieldName)} debe ser mayor o igual a ${minValue}`;
    }

    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: Record<string, string> = {
      userId: 'Usuario ID',
      title: 'Título',
      body: 'Contenido',
    };
    return labels[fieldName] || fieldName;
  }

  cancel(): void {
    this.router.navigate(['/posts']);
  }
}
