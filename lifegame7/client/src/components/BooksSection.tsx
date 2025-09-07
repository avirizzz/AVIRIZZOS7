import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import XPBar from "./XPBar";
import { Plus, Trash2, BookOpen, Award, ChevronDown, ChevronUp } from "lucide-react";

export default function BooksSection() {
  const { books, addBook, removeBook, updateBookProgress, completeBook } = useGameData();
  const { playSuccess } = useAudio();
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookAuthor, setNewBookAuthor] = useState("");
  const [newBookPages, setNewBookPages] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddBook = () => {
    if (newBookTitle.trim() && newBookPages) {
      addBook({
        title: newBookTitle.trim(),
        author: newBookAuthor.trim(),
        totalPages: Number(newBookPages)
      });
      setNewBookTitle("");
      setNewBookAuthor("");
      setNewBookPages("");
      playSuccess();
    }
  };

  const handleProgressUpdate = (bookId: string, pages: number) => {
    updateBookProgress(bookId, pages);
    playSuccess();
  };

  const handleComplete = (bookId: string) => {
    completeBook(bookId);
    playSuccess();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <BookOpen className="h-6 w-6 text-red-400" />
        <h2 className="text-2xl font-bold text-white">Book Mastery Tracker</h2>
      </div>

      {/* Add New Book - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-red-300">Add New Book</CardTitle>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              variant="ghost"
              className="text-red-300 hover:bg-red-900/20"
            >
              {showAddForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {showAddForm && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Book title..."
                value={newBookTitle}
                onChange={(e) => setNewBookTitle(e.target.value)}
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <Input
                placeholder="Author (optional)..."
                value={newBookAuthor}
                onChange={(e) => setNewBookAuthor(e.target.value)}
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <div className="flex space-x-2">
                <Input
                  placeholder="Total pages..."
                  value={newBookPages}
                  onChange={(e) => setNewBookPages(e.target.value)}
                  type="number"
                  min="1"
                  className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                />
                <Button 
                  onClick={handleAddBook}
                  disabled={!newBookTitle.trim() || !newBookPages}
                  className="bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-600"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Books Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => {
          const progressPercentage = (book.currentPage / book.totalPages) * 100;
          const isCompleted = book.completed;

          return (
            <Card 
              key={book.id} 
              className={`backdrop-blur-sm hover:scale-105 transition-transform duration-200 ${
                isCompleted 
                  ? "bg-gradient-to-br from-yellow-600/30 to-orange-600/30 border-yellow-400/50"
                  : "bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-400/50"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-white text-lg line-clamp-2">{book.title}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeBook(book.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                {book.author && (
                  <p className="text-sm text-gray-300">by {book.author}</p>
                )}
                <div className="flex items-center space-x-2">
                  {isCompleted && (
                    <Badge className="bg-yellow-600/50 text-white">
                      <Award className="h-3 w-3 mr-1" />
                      Mastered
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {book.currentPage}/{book.totalPages}
                  </div>
                  <div className="text-sm text-gray-400">
                    Progress: {progressPercentage.toFixed(1)}%
                  </div>
                </div>
                <XPBar 
                  current={book.currentPage}
                  max={book.totalPages}
                  color="from-orange-500 to-red-500"
                  size="sm"
                  showText={false}
                />
                {isCompleted ? (
                  <div className="text-center">
                    <Badge className="bg-green-600/50 text-white">
                      <Award className="h-4 w-4 mr-1" />
                      Book Mastery Badge Earned!
                    </Badge>
                    <div className="text-xs text-gray-300 mt-2">
                      Completed on {new Date(book.completedAt!).toLocaleDateString()}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleProgressUpdate(book.id, 1)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        size="sm"
                      >
                        +1 Page
                      </Button>
                      <Button
                        onClick={() => handleProgressUpdate(book.id, 10)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        size="sm"
                      >
                        +10 Pages
                      </Button>
                    </div>
                    {book.currentPage >= book.totalPages && (
                      <Button
                        onClick={() => handleComplete(book.id)}
                        className="w-full bg-yellow-600 hover:bg-yellow-700 text-white"
                        size="sm"
                      >
                        <Award className="h-4 w-4 mr-1" />
                        Mark Complete
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {books.length === 0 && (
        <Card className="bg-black/10 backdrop-blur-sm border-gray-600">
          <CardContent className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No Books Added</h3>
            <p className="text-gray-400">Add your first book to start building your reading mastery!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
