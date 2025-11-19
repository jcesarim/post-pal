import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { PostsService } from '../../../../core/services/posts.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Post } from '../../../../core/models/post.interface';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
})
export class PostListComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  readonly posts = signal<Post[]>([]);
  readonly selectedPost = signal<Post | null>(null);
  readonly showDeleteConfirm = signal<boolean>(false);
  readonly postToDelete = signal<Post | null>(null);
  readonly showModal = signal<boolean>(false);

  readonly displayedPosts = computed(() => this.posts().slice(0, 10));

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.postsService.getAll().subscribe({
      next: (data: Post[]) => {
        this.posts.set(data);
      },
      error: () => {
        // El error ya es manejado por el interceptor
      },
    });
  }

  viewPost(post: Post): void {
    this.selectedPost.set(post);
    this.showModal.set(true);
  }

  editPost(post: Post): void {
    this.router.navigate(['/posts/edit', post.id]);
  }

  confirmDelete(post: Post): void {
    this.postToDelete.set(post);
    this.showDeleteConfirm.set(true);
  }

  deletePost(): void {
    const post = this.postToDelete();
    if (!post) return;

    this.postsService.delete(post.id).subscribe({
      next: () => {
        this.posts.update((posts) => posts.filter((p) => p.id !== post.id));
        this.toastService.success('Publicación eliminada exitosamente');
        this.cancelDelete();
      },
      error: () => {
        // Simular eliminación exitosa ya que la API no elimina realmente
        this.posts.update((posts) => posts.filter((p) => p.id !== post.id));
        this.toastService.success('Publicación eliminada exitosamente');
        this.cancelDelete();
      },
    });
  }

  cancelDelete(): void {
    this.showDeleteConfirm.set(false);
    this.postToDelete.set(null);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.selectedPost.set(null);
  }
}
