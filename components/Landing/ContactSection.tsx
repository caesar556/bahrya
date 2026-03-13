"use client";

import Lottie from "lottie-react";
import animationData from "@/public/animation/Chef cooking fish.json";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  Phone,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      dir="rtl"
      className="relative py-24 px-6 bg-gradient-to-b from-sky-50 via-white to-sky-50"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Lottie Animation */}
        <div className="flex justify-center">
          <div className="w-64 md:w-80 lg:w-96">
            <Lottie animationData={animationData} loop autoplay />
          </div>
        </div>

        {/* Contact Card */}
        <Card className="rounded-3xl border-sky-100 shadow-xl hover:shadow-2xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-sky-900">
              تواصل معنا
            </CardTitle>

            <CardDescription className="text-sky-700">
              يسعدنا الرد على جميع استفساراتكم أو طلبات التعاون.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Phone */}
            <a
              href="tel:+201099002416"
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-sky-50 transition"
            >
              <Phone className="text-sky-600" />
              <span className="font-medium text-sky-900">+20 109 900 2416</span>
            </a>

            {/* Website */}
            <a
              href="https://www.bahrya.com"
              target="_blank"
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-sky-50 transition"
            >
              <Globe className="text-sky-600" />
              <span className="font-medium text-sky-900">www.bahrya.com</span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@bahrya.com"
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-sky-50 transition"
            >
              <Mail className="text-sky-600" />
              <span className="font-medium text-sky-900">info@bahrya.com</span>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 p-3 rounded-xl">
              <MapPin className="text-sky-600" />
              <span className="font-medium text-sky-900">Saudi Arabia</span>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="icon"
                className="border-sky-200 hover:bg-sky-50"
                asChild
              >
                <a href="#">
                  <Linkedin />
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="border-sky-200 hover:bg-sky-50"
                asChild
              >
                <a href="#">
                  <Instagram />
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="border-sky-200 hover:bg-sky-50"
                asChild
              >
                <a href="#">
                  <Facebook />
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="border-sky-200 hover:bg-sky-50"
                asChild
              >
                <a href="#">
                  <MessageCircle />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
