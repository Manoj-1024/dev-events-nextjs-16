import mongoose from 'mongoose';

export interface EventDoc extends mongoose.Document {
  title: string;
  slug: string;
  description: string;
  date: Date;
  location: string;
  address?: string;
  image?: string;
  organizer?: string;
  category?: string;
  capacity?: number;
  price?: number;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new mongoose.Schema<EventDoc>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    description: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    image: { type: String, trim: true },
    organizer: { type: String, trim: true },
    category: { type: String, trim: true },
    capacity: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

const Event = mongoose.models.Event || mongoose.model<EventDoc>('Event', EventSchema);
export default Event;
