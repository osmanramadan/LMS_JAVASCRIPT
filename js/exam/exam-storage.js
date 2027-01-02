
const ExamStorage={
    getExams:function(){
        return JSON.parse(localStorage.getItem("exams"))|| [];
    },
    saveExams:function(exams){
        localStorage.setItem("exams",JSON.stringify(exams));
    },
    getQuestions:function(){
        return JSON.parse(localStorage.getItem("questions"))||[];
    },
    saveQuestions:function(questions){
        localStorage.setItem("questions",JSON.stringify(questions));
    },
    getAttempts:function(){
        return JSON.parse(localStorage.getItem("examAttempts")) || [];
    },
    saveAttempts:function(attempts){
        localStorage.setItem("examAttempts",JSON.stringify(attempts));
    }
    
};