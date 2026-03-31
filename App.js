import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish homework', completed: false },
    { key: '2', description: 'Clean room', completed: true },
  ]);

  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        key: Date.now().toString(),
        description: newTask,
        completed: false,
      },
    ]);

    setNewTask('');
  };

  const toggleTask = (key) => {
    setTasks(
      tasks.map((task) =>
        task.key === key
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (key) => {
    setTasks(tasks.filter((task) => task.key !== key));
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.taskContainer}>
        <TouchableOpacity onPress={() => toggleTask(item.key)}>
          <Text style={styles.checkbox}>
            {item.completed ? '☑️' : '⬜️'}
          </Text>
        </TouchableOpacity>

        <Text
          style={
            item.completed
              ? styles.completedText
              : styles.normalText
          }
        >
          {item.description}
        </Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteTask(item.key)}
        >
          <Text style={styles.deleteText}>Delete Task</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My TODO List</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3e8ff',
    paddingTop: 50,
    paddingHorizontal: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6b21a8',
    textAlign: 'center',
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },

  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#a855f7',
    borderRadius: 10,
    padding: 10,
    backgroundColor: 'white',
  },

  addButton: {
    marginLeft: 10,
    backgroundColor: '#9333ea',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 10,
  },

  addText: {
    color: 'white',
    fontWeight: 'bold',
  },

  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e9d5ff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  checkbox: {
    fontSize: 20,
    marginRight: 10,
  },

  normalText: {
    flex: 1,
    fontSize: 18,
    color: '#4c1d95',
  },

  completedText: {
    flex: 1,
    fontSize: 18,
    color: '#7e22ce',
    textDecorationLine: 'line-through',
  },

  deleteButton: {
    backgroundColor: '#c084fc',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginLeft: 10,
  },

  deleteText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});