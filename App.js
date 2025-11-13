import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image, ToastAndroid, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const styles = StyleSheet.create({
    title: {
        backgroundColor: 'pink',
        fontWeight: 'bold',
        fontSize:30,
        borderBottomColor: 'violet',
        borderBottomWidth: 9,
        color: 'mediumvioletred',
        textAlign: 'center',
        padding: 10,

    },
    question: {
        fontSize: 20,
        backgroundColor: 'plum',
        marginVertical: 5,
        textAlign: 'center',
        color: 'mediumvioletred',
        fontWeight: 'bold',
        padding: 10,
        borderColor: 'orchid',
        borderWidth: 5,
    },
    pic: {
        width: 411,
        height: 250,
        flex: 1,
        borderWidth: 6,
        borderColor: 'pink',
        alignItems: 'center',
    },
    picker:{
        backgroundColor: 'lightpink',
        color: 'deeppink',


    },
    opal: {
        margin: 5,
        backgroundColor: 'deeppink',
        height: 50,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',

    },
    button: {
        fontSize: 20,
        color: 'white',
        fontWeight: 'condensedBold',
    },
    scroll:{
        marginTop: 40,
        marginBottom: 50,
        backgroundColor: 'seashell'
    }
});

const QuizItem = ({ image, question, options, selectedValue, onValueChange }) => (
    <View style={{ marginVertical: 15 }}>
        <Image source={{ uri: image }} style={styles.pic} />
        <Text style={styles.question}>{question}</Text>
        <Picker style= {styles.picker} selectedValue={selectedValue} onValueChange={onValueChange}>
            {options.map((opt, idx) => (
                <Picker.Item key={idx} label={opt} value={opt} />
            ))}
        </Picker>
    </View>
);

const QuizApp = () => {
    const questions = [
        {
            image: 'https://devotedtodog.com/wp-content/uploads/2022/09/When-Do-Golden-Retrievers-Get-Full-Coat.png',
            question: 'What breed of dog is this?',
            options: ['Golden Retriever', 'Chiwawa', 'Corgi'],
            correct: 'Golden Retriever',
        },
        {
            image: 'https://betterwithcats.net/wp-content/uploads/2023/06/Wonderful-Calico-cat-sitting-outdoor-on-a-wall.jpg',
            question: 'What breed of cat is this?',
            options: ['Ragdoll', 'Persian', 'Calico'],
            correct: 'Calico',
        },
        {
            image: 'https://www.thepetstep.com/wp-content/uploads/2019/07/Lynx-Mini-Rex.jpg',
            question: 'What breed of rabbit is this?',
            options: ['Himalayan', 'Mini rex', 'Lion head'],
            correct: 'Mini rex',
        },
    ];

    const [answers, setAnswers] = useState(Array(questions.length).fill(''));

    const handleAnswerChange = (index, value) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
    };

    const handleSubmit = () => {
        let score = 0;
        questions.forEach((q, i) => {
            if (answers[i] === q.correct) score++;
        });

        let message = 'You got'+' '+ score+' ' + 'out of 3 correct.';
        if (score === questions.length) message = 'Congratulations! You got them all correct!';
        else if (score === 0) message = '0 out of 3! Better luck next time!';

        ToastAndroid.show(message, ToastAndroid.SHORT);
    };

    return (
        <ScrollView style={styles.scroll}>
            <Text style={styles.title}>
                <FontAwesome name="paw" size={24} color="deeppink" /> Animal breeds!
            </Text>

            {questions.map((q, index) => (
                <QuizItem
                    key={index}
                    image={q.image}
                    question={q.question}
                    options={q.options}
                    selectedValue={answers[index]}
                    onValueChange={(value) => handleAnswerChange(index, value)}
                />
            ))}

            <TouchableOpacity
                style={
                styles.opal
                }
                onPress={handleSubmit}
            >
                <Text style ={styles.button}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};


export default QuizApp;
