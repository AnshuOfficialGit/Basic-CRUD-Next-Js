import { Schema, models, model } from "mongoose";

const TopicSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const Topic = models.Topic || model("Topic", TopicSchema);

export default Topic;
