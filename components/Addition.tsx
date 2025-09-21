import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const digits = 4;

const App: React.FC = () => {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [answerDigits, setAnswerDigits] = useState<string[]>([]);
  const [inputs, setInputs] = useState<string[]>(Array(digits).fill(""));
  const [currentIndex, setCurrentIndex] = useState<number>(digits - 1);

  // Generate new problem
  const generateProblem = (): void => {
    let a: number, b: number;
    do {
      a = Math.floor(1000 + Math.random() * 9000);
      b = Math.floor(1000 + Math.random() * 9000);
    } while (a + b > 9999);

    setNum1(a);
    setNum2(b);
    setAnswerDigits((a + b).toString().padStart(digits, "0").split(""));
    setInputs(Array(digits).fill(""));
    setCurrentIndex(digits - 1);
  };

  useEffect(() => {
    generateProblem();
  }, []);

  const enterDigit = (d: number | string): void => {
    if (currentIndex < 0) return;
    const newInputs = [...inputs];
    newInputs[currentIndex] = String(d);
    setInputs(newInputs);

    setCurrentIndex(currentIndex - 1);

    
  };

  const backspace = (): void => {
    debugger;
    if (currentIndex < digits - 1) {
      setCurrentIndex(currentIndex + 1);
      setInputs((prevInputs) => {
        const newInputs = [...prevInputs];
        newInputs[currentIndex + 1] = "";
        return newInputs;
      });
    }
  };

  const checkFinalAnswer = (currentInputs: string[] = inputs): void => {
    const userAnswer = currentInputs.join("");
    const correctAnswer = answerDigits.join("");
    if (userAnswer === correctAnswer) {
      alert("✅ Correct! Good job!");
    } else {
      alert("❌ Incorrect Please try again.");
    }
  };

  const renderDigits = (number: number): JSX.Element[] =>
    number
      .toString()
      .padStart(digits, "0")
      .split("")
      .map((d, i) => (
        <View key={i} style={styles.digitBox}>
          <Text style={styles.digitText}>{d}</Text>
        </View>
      ));

  return (
    <View style={styles.container}>
      <View style={styles.problemRow}>{renderDigits(num1)}</View>

      <View style={styles.problemRow}>
        <Text style={styles.plusSign}>+</Text>
        {renderDigits(num2)}
      </View>

      <View style={styles.line} />

      <View style={styles.problemRow}>
        {inputs.map((val, i) => {
          const isCorrect = val !== "" && val === answerDigits[i];
    const isWrong = val !== "" && val !== answerDigits[i];

          const boxStyle = [
            styles.inputBox,
            isCorrect ? styles.correct : null,
            isWrong ? styles.wrong : null,
          ];

          return (
            <View key={i} style={boxStyle}>
              <Text style={styles.inputText}>{val}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.keypad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "✔️"].map((key, idx) => (
          <TouchableOpacity
            key={idx}
            style={[
              styles.key,
              key === "⌫" ? styles.backspace : null,
              key === "✔️" ? styles.check : null,
            ]}
            onPress={() => {
              if (key === "⌫") backspace();
              else if (key === "✔️") checkFinalAnswer();
              else enterDigit(key);
            }}
          >
            <Text style={styles.keyText}>{key}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e3f2fd",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  problemRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 5,
    position: "relative",
  },
  digitBox: {
    width: 40,
    height: 40,
    marginHorizontal: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  digitText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  plusSign: {
    position: "absolute",
    left: -30,
    top: 5,
    fontSize: 30,
    fontWeight: "bold",
  },
  line: {
    height: 2,
    backgroundColor: "#000",
    width: "100%",
    marginVertical: 6,
  },
  inputBox: {
    width: 40,
    height: 40,
    borderWidth: 2,
    borderColor: "#2196f3",
    borderRadius: 6,
    marginHorizontal: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  inputText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  correct: {
    borderColor: "green",
    backgroundColor: "#c8e6c9",
  },
  wrong: {
    borderColor: "red",
    backgroundColor: "#ffcdd2",
  },
  keypad: {
    marginTop: 20,
    width: "80%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  key: {
    width: "30%",
    margin: "1.5%",
    paddingVertical: 15,
    backgroundColor: "#90caf9",
    borderRadius: 10,
    alignItems: "center",
  },
  keyText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  backspace: {
    backgroundColor: "#f44336",
  },
  check: {
    backgroundColor: "#4caf50",
  },
});
