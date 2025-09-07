import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGameData } from "@/lib/stores/useGameData";
import { useAudio } from "@/lib/stores/useAudio";
import XPBar from "./XPBar";
import { Plus, Trash2, BookOpen, GraduationCap, ChevronDown, ChevronUp } from "lucide-react";

export default function AcademicsSection() {
  const { subjects, addSubject, removeSubject, addGrade, getItemLevel, getXPProgressForLevel } = useGameData();
  const { playSuccess } = useAudio();
  const [newSubjectName, setNewSubjectName] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [scoredMarks, setScoredMarks] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const [showAddSubjectForm, setShowAddSubjectForm] = useState(false);
  const [showAddGradeForm, setShowAddGradeForm] = useState(false);

  const handleAddSubject = () => {
    if (newSubjectName.trim()) {
      addSubject(newSubjectName.trim());
      setNewSubjectName("");
      playSuccess();
    }
  };

  const handleAddGrade = () => {
    if (selectedSubject && scoredMarks && totalMarks && !isNaN(Number(scoredMarks)) && !isNaN(Number(totalMarks))) {
      const scored = Number(scoredMarks);
      const total = Number(totalMarks);
      if (scored >= 0 && total > 0 && scored <= total) {
        addGrade(selectedSubject, scored, total);
        setScoredMarks("");
        setTotalMarks("");
        setSelectedSubject("");
        playSuccess();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <GraduationCap className="h-6 w-6 text-red-400" />
        <h2 className="text-2xl font-bold text-white">Academic Progress Tracker</h2>
      </div>

      {/* Add New Subject - Collapsible */}
      <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-red-300">Add New Subject</CardTitle>
            <Button
              onClick={() => setShowAddSubjectForm(!showAddSubjectForm)}
              variant="ghost"
              className="text-red-300 hover:bg-red-900/20"
            >
              {showAddSubjectForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {showAddSubjectForm && (
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Enter subject name..."
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSubject()}
                className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
              <Button 
                onClick={handleAddSubject}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Add Grade - Collapsible */}
      {subjects.length > 0 && (
        <Card className="bg-black/20 backdrop-blur-sm border-red-500/30">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-red-300">Add New Grade</CardTitle>
              <Button
                onClick={() => setShowAddGradeForm(!showAddGradeForm)}
                variant="ghost"
                className="text-red-300 hover:bg-red-900/20"
              >
                {showAddGradeForm ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
          </CardHeader>
          {showAddGradeForm && (
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="bg-gray-800/50 border border-gray-600 rounded-md px-3 py-2 text-white"
                >
                  <option value="">Select Subject</option>
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))}
                </select>
                <Input
                  placeholder="Marks scored"
                  value={scoredMarks}
                  onChange={(e) => setScoredMarks(e.target.value)}
                  type="number"
                  min="0"
                  className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                />
                <Input
                  placeholder="Total marks"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  type="number"
                  min="1"
                  className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                />
              </div>
              <Button 
                onClick={handleAddGrade}
                disabled={!selectedSubject || !scoredMarks || !totalMarks}
                className="bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-600"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Grade
              </Button>
            </CardContent>
          )}
        </Card>
      )}

      {/* Subjects Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => {
          const level = getItemLevel(subject.xp);
          const averageGrade = subject.grades.length > 0 
            ? subject.grades.reduce((sum, grade) => sum + (grade.scored / grade.total) * 100, 0) / subject.grades.length 
            : 0;
          const { current: currentLevelXP, total: neededXP } = getXPProgressForLevel(subject.xp, level);

          return (
            <Card 
              key={subject.id} 
              className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-400/50 backdrop-blur-sm hover:scale-105 transition-transform duration-200"
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-white text-lg">{subject.name}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSubject(subject.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-blue-600/50 text-white">
                    Level {level}
                  </Badge>
                  <span className="text-sm text-gray-300">{subject.xp} XP</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {averageGrade.toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-400">
                    Average ({subject.grades.length} grades)
                  </div>
                </div>
                <XPBar 
                  current={currentLevelXP}
                  max={neededXP}
                  color="from-blue-500 to-cyan-500"
                  size="sm"
                  showText={false}
                />
                <div className="text-xs text-center text-gray-400">
                  {currentLevelXP}/{neededXP} XP to level {level + 1}
                </div>
                {subject.grades.length > 0 && (
                  <div className="text-xs text-gray-400 space-y-1">
                    <div>Recent grades:</div>
                    {subject.grades.slice(-3).map((grade, index) => (
                      <div key={index} className="text-blue-300">
                        {grade.scored}/{grade.total} ({((grade.scored / grade.total) * 100).toFixed(1)}%)
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {subjects.length === 0 && (
        <Card className="bg-black/10 backdrop-blur-sm border-gray-600">
          <CardContent className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No Subjects Yet</h3>
            <p className="text-gray-400">Add your first subject to start tracking academic progress!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
