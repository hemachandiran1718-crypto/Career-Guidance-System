
package com.career.guidance.service;

import com.career.guidance.dto.SkillAssessmentQuestion;
import com.career.guidance.dto.SkillAssessmentRequest;
import com.career.guidance.dto.SkillAssessmentResponse;
import com.career.guidance.entity.Skill;
import com.career.guidance.entity.SkillAssessment;
import com.career.guidance.entity.StudentSkill;
import com.career.guidance.repository.SkillAssessmentRepository;
import com.career.guidance.repository.SkillRepository;
import com.career.guidance.repository.StudentSkillRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SkillAssessmentService {

    private final SkillRepository skillRepository;
    private final StudentSkillRepository studentSkillRepository;
    private final SkillAssessmentRepository assessmentRepository;

    private record Question(
            String question,
            List<String> options,
            int correctAnswer
    ) {}

    private final Map<String, List<Question>> questionBank = new HashMap<>();

    public SkillAssessmentService(
            SkillRepository skillRepository,
            StudentSkillRepository studentSkillRepository,
            SkillAssessmentRepository assessmentRepository
    ) {
        this.skillRepository = skillRepository;
        this.studentSkillRepository = studentSkillRepository;
        this.assessmentRepository = assessmentRepository;

        loadQuestions();
    }

    private void add(String skill, String question,
                     String a, String b, String c, String d,
                     int answer) {

        questionBank.computeIfAbsent(skill.toLowerCase(), k -> new ArrayList<>())
                .add(new Question(
                        question,
                        List.of(a, b, c, d),
                        answer
                ));
    }

    private void loadQuestions() {

        // JAVA - 10 Questions
        add("Java", "Which keyword is used to inherit a class?",
                "implements", "extends", "inherits", "super", 1);

        add("Java", "Which method is the entry point of a Java application?",
                "start()", "run()", "main()", "init()", 2);

        add("Java", "Which collection does not allow duplicate elements?",
                "ArrayList", "LinkedList", "HashSet", "Vector", 2);

        add("Java", "Which component executes Java bytecode?",
                "JDK", "JVM", "JRE", "JAR", 1);

        add("Java", "Which type of object cannot be modified after creation?",
                "String", "StringBuilder", "ArrayList", "StringBuffer", 0);

        add("Java", "Which keyword is used to implement an interface?",
                "extends", "implements", "interface", "abstract", 1);

        add("Java", "Which block is used to handle exceptions?",
                "try-catch", "for", "switch", "while", 0);

        add("Java", "Which collection provides a resizable array?",
                "HashMap", "HashSet", "ArrayList", "TreeSet", 2);

        add("Java", "Which operator compares primitive values for equality?",
                "=", "==", "!=", "->", 1);

        add("Java", "Which access modifier makes a member accessible only within its class?",
                "public", "protected", "default", "private", 3);


        // PYTHON - 10 Questions
        add("Python", "Which keyword is used to define a function?",
                "function", "def", "fun", "define", 1);

        add("Python", "Which data structure stores key-value pairs?",
                "List", "Tuple", "Dictionary", "Set", 2);

        add("Python", "Which collection is mutable?",
                "Tuple", "String", "List", "None", 2);

        add("Python", "How are code blocks identified in Python?",
                "Braces", "Indentation", "Semicolons", "Parentheses", 1);

        add("Python", "Which function returns the number of items?",
                "size()", "count()", "len()", "length()", 2);

        add("Python", "Which data type is immutable?",
                "List", "Dictionary", "Set", "Tuple", 3);

        add("Python", "Which keyword handles an exception?",
                "catch", "except", "error", "final", 1);

        add("Python", "What does range(1, 5) generate?",
                "1, 2, 3, 4", "1, 2, 3, 4, 5",
                "0, 1, 2, 3, 4", "2, 3, 4, 5", 0);

        add("Python", "Which value represents the absence of a value?",
                "null", "undefined", "None", "empty", 2);

        add("Python", "Which symbol is used for single-line comments?",
                "//", "#", "/*", "--", 1);


        // SQL - 10 Questions
        add("SQL", "Which command retrieves data from a table?",
                "INSERT", "UPDATE", "SELECT", "DELETE", 2);

        add("SQL", "Which clause filters rows?",
                "ORDER BY", "WHERE", "GROUP BY", "JOIN", 1);

        add("SQL", "Which function counts rows?",
                "SUM()", "AVG()", "COUNT()", "TOTAL()", 2);

        add("SQL", "Which key uniquely identifies each table row?",
                "Foreign Key", "Primary Key", "Index", "Default Key", 1);

        add("SQL", "Which JOIN returns matching records from both tables?",
                "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN", 2);

        add("SQL", "Which clause groups rows with common values?",
                "GROUP BY", "ORDER BY", "WHERE", "LIMIT", 0);

        add("SQL", "Which keyword sorts results in descending order?",
                "ASC", "SORT", "DESC", "REVERSE", 2);

        add("SQL", "Which command adds new rows?",
                "ADD", "INSERT", "CREATE", "ALTER", 1);

        add("SQL", "Which command modifies existing records?",
                "UPDATE", "CHANGE", "MODIFY TABLE", "ALTER DATABASE", 0);

        add("SQL", "Which constraint prevents duplicate values?",
                "NOT NULL", "DEFAULT", "UNIQUE", "CHECK", 2);


        // JAVASCRIPT - 10 Questions
        add("JavaScript", "Which keyword declares a block-scoped variable?",
                "var", "let", "static", "define", 1);

        add("JavaScript", "Which method converts JSON text into a JavaScript object?",
                "JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()", 1);

        add("JavaScript", "Which operator checks strict equality?",
                "=", "==", "===", "!=", 2);

        add("JavaScript", "Which method adds an item to the end of an array?",
                "pop()", "push()", "shift()", "slice()", 1);

        add("JavaScript", "Which keyword declares a function?",
                "func", "method", "function", "define", 2);

        add("JavaScript", "Which method registers an event handler?",
                "addEventListener()", "addEvent()", "onEvent()", "listen()", 0);

        add("JavaScript", "Which array method creates a new array by transforming elements?",
                "forEach()", "map()", "find()", "includes()", 1);

        add("JavaScript", "Which keyword prevents reassignment of a variable?",
                "let", "var", "const", "static", 2);

        add("JavaScript", "Which keyword waits for a Promise inside an async function?",
                "wait", "await", "defer", "pause", 1);

        add("JavaScript", "Which method removes the last array element?",
                "shift()", "pop()", "push()", "unshift()", 1);


        // HTML - 10 Questions
        add("HTML", "Which tag creates a hyperlink?",
                "<link>", "<a>", "<href>", "<url>", 1);

        add("HTML", "Which tag displays an image?",
                "<image>", "<picture-src>", "<img>", "<src>", 2);

        add("HTML", "Which tag represents the largest heading?",
                "<h6>", "<head>", "<h1>", "<heading>", 2);

        add("HTML", "Which element represents introductory content?",
                "<header>", "<section>", "<footer>", "<aside>", 0);

        add("HTML", "Which tag creates a form?",
                "<input>", "<form>", "<fieldset-only>", "<data>", 1);

        add("HTML", "Which attribute provides alternative text for an image?",
                "title", "src", "alt", "href", 2);

        add("HTML", "Which tag creates an unordered list?",
                "<ol>", "<li>", "<ul>", "<dl>", 2);

        add("HTML", "Which tag represents a table row?",
                "<td>", "<th>", "<tr>", "<table-row>", 2);

        add("HTML", "Which attribute specifies a link destination?",
                "src", "href", "alt", "target-only", 1);

        add("HTML", "Which declaration identifies an HTML5 document?",
                "<!DOCTYPE html>", "<HTML5>", "<DOCTYPE>", "<html version='5'>", 0);


        // CSS - 10 Questions
        add("CSS", "Which property changes text color?",
                "background", "font-style", "color", "text-size", 2);

        add("CSS", "Which selector targets an element by its ID?",
                ".class", "#id", "*id", "element", 1);

        add("CSS", "Which property enables Flexbox?",
                "position: flex", "display: flex", "flex: display", "layout: flex", 1);

        add("CSS", "Which property controls space outside an element?",
                "padding", "margin", "border", "outline", 1);

        add("CSS", "Which property controls space inside an element's border?",
                "margin", "padding", "gap", "position", 1);

        add("CSS", "Which value includes padding and border in the declared width?",
                "content-box", "border-box", "margin-box", "padding-box", 1);

        add("CSS", "Which position value keeps an element fixed relative to the viewport?",
                "static", "relative", "absolute", "fixed", 3);

        add("CSS", "Which CSS feature applies styles based on screen size?",
                "Keyframes", "Media queries", "Transitions", "Variables", 1);

        add("CSS", "Which property rounds an element's corners?",
                "border-style", "border-radius", "corner-style", "outline-radius", 1);

        add("CSS", "Which property enables CSS Grid?",
                "display: grid", "position: grid", "grid: display", "layout: table", 0);


        // REACT - 10 Questions
        add("React", "Which Hook manages component state?",
                "useEffect", "useState", "useRef", "useMemo", 1);

        add("React", "What does JSX allow developers to write?",
                "SQL inside Java", "HTML-like syntax in JavaScript",
                "CSS inside SQL", "Java inside HTML", 1);

        add("React", "Why is a key prop used when rendering lists?",
                "To add CSS", "To identify list elements",
                "To create routes", "To fetch data", 1);

        add("React", "Which Hook handles side effects?",
                "useState", "useEffect", "useId", "useCallback", 1);

        add("React", "What are props?",
                "Read-only data passed to components",
                "Database tables", "CSS selectors", "Event loops", 0);

        add("React", "How should a React component name normally begin?",
                "Lowercase letter", "Uppercase letter",
                "Number", "Underscore", 1);

        add("React", "Which event handler is used for a click?",
                "onclick", "onClick", "clickEvent", "on-click", 1);

        add("React", "Which JavaScript method is commonly used to render lists?",
                "filter()", "map()", "reduce()", "sort()", 1);

        add("React", "What is a controlled input?",
                "An input whose value is managed by React state",
                "An input without a value",
                "An input managed only by CSS",
                "An input that cannot be changed", 0);

        add("React", "Which Hook can share data across components using context?",
                "useContext", "useState", "useRef", "useMemo", 0);


        // SPRING BOOT - 10 Questions
        add("Spring Boot", "Which annotation marks the main Spring Boot application class?",
                "@SpringBootApplication", "@SpringApplication",
                "@BootApplication", "@Main", 0);

        add("Spring Boot", "Which annotation handles HTTP GET requests?",
                "@PostMapping", "@GetMapping", "@PutMapping", "@DeleteMapping", 1);

        add("Spring Boot", "Which annotation marks a REST controller?",
                "@Service", "@Repository", "@RestController", "@Entity", 2);

        add("Spring Boot", "Which annotation marks a service-layer class?",
                "@Service", "@Table", "@RequestBody", "@Column", 0);

        add("Spring Boot", "Where are Spring Boot application properties commonly configured?",
                "pom.xml", "application.properties",
                "index.html", "package.json", 1);

        add("Spring Boot", "Which annotation maps a Java class to a database entity?",
                "@Component", "@Entity", "@Autowired", "@Bean", 1);

        add("Spring Boot", "Which annotation binds the request body to a method parameter?",
                "@PathVariable", "@RequestParam", "@RequestBody", "@ResponseStatus", 2);

        add("Spring Boot", "Which annotation reads a value from a URL path?",
                "@PathVariable", "@RequestBody", "@Entity", "@Service", 0);

        add("Spring Boot", "Which tool is commonly used to manage Java project dependencies?",
                "Maven", "Photoshop", "Figma", "Excel", 0);

        add("Spring Boot", "Which annotation is commonly used to map a class to a database table?",
                "@Table", "@GetMapping", "@Override", "@JsonIgnore", 0);


        // MACHINE LEARNING - 10 Questions
        add("Machine Learning", "Which learning type uses labeled training data?",
                "Unsupervised learning", "Supervised learning",
                "Reinforcement learning", "Random learning", 1);

        add("Machine Learning", "Which algorithm can be used for classification and regression?",
                "Decision Tree", "Bubble Sort", "Binary Search", "Quick Sort", 0);

        add("Machine Learning", "What is overfitting?",
                "Model performs well on training data but poorly on new data",
                "Model has no parameters",
                "Model always predicts zero",
                "Model has no training data", 0);

        add("Machine Learning", "Which task predicts categories such as spam or not spam?",
                "Regression", "Classification", "Clustering", "Sorting", 1);

        add("Machine Learning", "Which task predicts a continuous numerical value?",
                "Classification", "Regression", "Clustering", "Association", 1);

        add("Machine Learning", "Why is a dataset split into training and testing sets?",
                "To train and evaluate model performance",
                "To remove all features",
                "To increase file size",
                "To avoid using algorithms", 0);

        add("Machine Learning", "What is a feature in machine learning?",
                "An input variable used by a model",
                "The final prediction only",
                "A programming language",
                "A database password", 0);

        add("Machine Learning", "Which learning method groups similar data without labeled outputs?",
                "Supervised learning", "Unsupervised learning",
                "Transfer learning only", "Manual learning", 1);

        add("Machine Learning", "Which metric measures the proportion of correct classifications?",
                "Accuracy", "Mean", "Variance", "Entropy only", 0);

        add("Machine Learning", "What is the purpose of feature scaling?",
                "To put feature values on comparable scales",
                "To delete the target variable",
                "To convert all data to text",
                "To remove the training set", 0);
    }

    private String normalizeSkillName(String skillName) {
        return skillName.trim().toLowerCase();
    }

    private StudentSkill getStudentSkill(Integer studentId, Integer skillId) {
        return studentSkillRepository
                .findByStudentIdAndSkillId(studentId, skillId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "This skill is not assigned to the student."
                        )
                );
    }

    public List<SkillAssessmentQuestion> getQuestions(
            Integer studentId,
            Integer skillId
    ) {
        getStudentSkill(studentId, skillId);

        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Skill not found.")
                );

        List<Question> questions = questionBank.get(
                normalizeSkillName(skill.getSkillName())
        );

        if (questions == null) {
            throw new IllegalArgumentException(
                    "Assessment is not available for this skill."
            );
        }

        List<SkillAssessmentQuestion> result = new ArrayList<>();

        for (int i = 0; i < questions.size(); i++) {
            Question question = questions.get(i);

            result.add(new SkillAssessmentQuestion(
                    i + 1,
                    question.question(),
                    question.options()
            ));
        }

        return result;
    }

    @Transactional
    public SkillAssessmentResponse submitAssessment(
            SkillAssessmentRequest request
    ) {
        if (request == null
                || request.studentId() == null
                || request.skillId() == null
                || request.answers() == null) {
            throw new IllegalArgumentException(
                    "Student, skill and answers are required."
            );
        }

        StudentSkill studentSkill = getStudentSkill(
                request.studentId(),
                request.skillId()
        );

        Skill skill = skillRepository.findById(request.skillId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Skill not found.")
                );

        List<Question> questions = questionBank.get(
                normalizeSkillName(skill.getSkillName())
        );

        if (questions == null) {
            throw new IllegalArgumentException(
                    "Assessment is not available for this skill."
            );
        }

        if (request.answers().size() != questions.size()) {
            throw new IllegalArgumentException(
                    "Please answer all " + questions.size() + " questions."
            );
        }

        int correctAnswers = 0;

        for (int i = 0; i < questions.size(); i++) {
            Integer selectedAnswer = request.answers().get(i);

            if (selectedAnswer == null
                    || selectedAnswer < 0
                    || selectedAnswer >= questions.get(i).options().size()) {
                throw new IllegalArgumentException(
                        "Invalid answer for question " + (i + 1) + "."
                );
            }

            if (selectedAnswer == questions.get(i).correctAnswer()) {
                correctAnswers++;
            }
        }

        double score = (correctAnswers * 100.0) / questions.size();

        String proficiency;

        if (score < 40) {
            proficiency = "Beginner";
        } else if (score < 70) {
            proficiency = "Intermediate";
        } else {
            proficiency = "Advanced";
        }

        studentSkill.setProficiencyLevel(proficiency);
        studentSkillRepository.save(studentSkill);

        SkillAssessment assessment = new SkillAssessment();
        assessment.setStudentId(request.studentId());
        assessment.setSkillId(request.skillId());
        assessment.setTotalQuestions(questions.size());
        assessment.setCorrectAnswers(correctAnswers);
        assessment.setScore(score);
        assessment.setProficiencyLevel(proficiency);

        assessmentRepository.save(assessment);

        String message;

        if (score >= 70) {
            message = "Excellent performance!";
        } else if (score >= 40) {
            message = "Good effort! Keep improving.";
        } else {
            message = "Keep learning and try again!";
        }

        return new SkillAssessmentResponse(
                request.studentId(),
                request.skillId(),
                skill.getSkillName(),
                questions.size(),
                correctAnswers,
                score,
                proficiency,
                message
        );
    }

    public List<SkillAssessment> getAssessmentHistory(Integer studentId) {
        return assessmentRepository
                .findByStudentIdOrderByAssessedAtDesc(studentId);
    }
}
