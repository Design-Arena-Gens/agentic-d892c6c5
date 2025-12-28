'use client'

import { useState, useEffect } from 'react'
import { Phone, Calendar, Clock, Mic, Volume2, Wifi, Battery, Signal } from 'lucide-react'
import { format } from 'date-fns'

interface Meeting {
  id: string
  title: string
  time: string
  duration: string
}

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [listening, setListening] = useState(false)
  const [command, setCommand] = useState('')
  const [response, setResponse] = useState('Hello, I am JARVIS. How may I assist you today?')
  const [meetings, setMeetings] = useState<Meeting[]>([
    { id: '1', title: 'Team Standup', time: '09:00 AM', duration: '30 min' },
    { id: '2', title: 'Project Review', time: '02:00 PM', duration: '1 hour' },
    { id: '3', title: 'Client Call', time: '04:30 PM', duration: '45 min' },
  ])
  const [phoneStatus, setPhoneStatus] = useState({
    volume: 70,
    wifi: true,
    bluetooth: true,
    battery: 85,
    signal: 4,
  })

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleCommand = (cmd: string) => {
    const lowerCmd = cmd.toLowerCase()

    if (lowerCmd.includes('meeting') || lowerCmd.includes('schedule')) {
      setResponse(`You have ${meetings.length} meetings scheduled today. Your next meeting is "${meetings[0].title}" at ${meetings[0].time}.`)
    } else if (lowerCmd.includes('time') || lowerCmd.includes('clock')) {
      setResponse(`The current time is ${format(currentTime, 'h:mm:ss a')}`)
    } else if (lowerCmd.includes('volume')) {
      if (lowerCmd.includes('up') || lowerCmd.includes('increase')) {
        const newVolume = Math.min(100, phoneStatus.volume + 10)
        setPhoneStatus({ ...phoneStatus, volume: newVolume })
        setResponse(`Volume increased to ${newVolume}%`)
      } else if (lowerCmd.includes('down') || lowerCmd.includes('decrease')) {
        const newVolume = Math.max(0, phoneStatus.volume - 10)
        setPhoneStatus({ ...phoneStatus, volume: newVolume })
        setResponse(`Volume decreased to ${newVolume}%`)
      } else {
        setResponse(`Current volume is at ${phoneStatus.volume}%`)
      }
    } else if (lowerCmd.includes('wifi')) {
      if (lowerCmd.includes('on') || lowerCmd.includes('enable')) {
        setPhoneStatus({ ...phoneStatus, wifi: true })
        setResponse('WiFi enabled')
      } else if (lowerCmd.includes('off') || lowerCmd.includes('disable')) {
        setPhoneStatus({ ...phoneStatus, wifi: false })
        setResponse('WiFi disabled')
      } else {
        setResponse(`WiFi is currently ${phoneStatus.wifi ? 'enabled' : 'disabled'}`)
      }
    } else if (lowerCmd.includes('bluetooth')) {
      if (lowerCmd.includes('on') || lowerCmd.includes('enable')) {
        setPhoneStatus({ ...phoneStatus, bluetooth: true })
        setResponse('Bluetooth enabled')
      } else if (lowerCmd.includes('off') || lowerCmd.includes('disable')) {
        setPhoneStatus({ ...phoneStatus, bluetooth: false })
        setResponse('Bluetooth disabled')
      } else {
        setResponse(`Bluetooth is currently ${phoneStatus.bluetooth ? 'enabled' : 'disabled'}`)
      }
    } else if (lowerCmd.includes('battery')) {
      setResponse(`Battery level is at ${phoneStatus.battery}%`)
    } else if (lowerCmd.includes('add meeting') || lowerCmd.includes('create meeting')) {
      const newMeeting: Meeting = {
        id: String(meetings.length + 1),
        title: 'New Meeting',
        time: format(new Date(currentTime.getTime() + 3600000), 'hh:mm a'),
        duration: '30 min'
      }
      setMeetings([...meetings, newMeeting])
      setResponse(`Meeting created for ${newMeeting.time}`)
    } else if (lowerCmd.includes('hello') || lowerCmd.includes('hi')) {
      setResponse('Hello! I am at your service.')
    } else {
      setResponse('Command acknowledged. How else may I assist you?')
    }

    setCommand('')
  }

  const toggleListening = () => {
    setListening(!listening)
    if (!listening) {
      setResponse('Listening...')
    }
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-jarvis-blue glow-text mb-2">
            JARVIS
          </h1>
          <p className="text-jarvis-blue/70 text-sm md:text-base">Just A Rather Very Intelligent System</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Phone Controls */}
          <div className="space-y-6">
            {/* Phone Status */}
            <div className="jarvis-border jarvis-gradient rounded-xl p-6 glow">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="text-jarvis-blue" size={24} />
                <h2 className="text-xl font-semibold">Phone Control</h2>
              </div>

              <div className="space-y-4">
                {/* Status Icons */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Signal className={phoneStatus.signal > 0 ? 'text-jarvis-blue' : 'text-gray-500'} size={16} />
                    <span>Signal</span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-1 h-3 rounded ${i < phoneStatus.signal ? 'bg-jarvis-blue' : 'bg-gray-700'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Wifi className={phoneStatus.wifi ? 'text-jarvis-blue' : 'text-gray-500'} size={16} />
                    <span>WiFi</span>
                  </div>
                  <button
                    onClick={() => setPhoneStatus({ ...phoneStatus, wifi: !phoneStatus.wifi })}
                    className={`px-3 py-1 rounded ${phoneStatus.wifi ? 'bg-jarvis-blue/20 text-jarvis-blue' : 'bg-gray-700'}`}
                  >
                    {phoneStatus.wifi ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Battery className="text-jarvis-blue" size={16} />
                    <span>Battery</span>
                  </div>
                  <span className="text-jarvis-blue">{phoneStatus.battery}%</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Volume2 className="text-jarvis-blue" size={16} />
                    <span>Volume</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={phoneStatus.volume}
                      onChange={(e) => setPhoneStatus({ ...phoneStatus, volume: parseInt(e.target.value) })}
                      className="w-24 accent-jarvis-blue"
                    />
                    <span className="text-jarvis-blue w-12 text-right">{phoneStatus.volume}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clock */}
            <div className="jarvis-border jarvis-gradient rounded-xl p-6 glow">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="text-jarvis-blue" size={24} />
                <h2 className="text-xl font-semibold">Clock</h2>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-jarvis-blue glow-text mb-2">
                  {format(currentTime, 'HH:mm:ss')}
                </div>
                <div className="text-jarvis-blue/70">
                  {format(currentTime, 'EEEE, MMMM d, yyyy')}
                </div>
              </div>
            </div>
          </div>

          {/* Center Column - Voice Interface */}
          <div className="lg:col-span-1">
            <div className="jarvis-border jarvis-gradient rounded-xl p-6 glow h-full flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                <Mic className="text-jarvis-blue" size={24} />
                <h2 className="text-xl font-semibold">Voice Command</h2>
              </div>

              {/* Listening Indicator */}
              <div className="flex-1 flex flex-col items-center justify-center mb-6">
                <button
                  onClick={toggleListening}
                  className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all ${
                    listening
                      ? 'bg-jarvis-blue/30 animate-pulse-slow'
                      : 'bg-jarvis-blue/10 hover:bg-jarvis-blue/20'
                  }`}
                >
                  <div className={`absolute inset-0 rounded-full ${listening ? 'glow' : ''}`} />
                  <Mic className="text-jarvis-blue relative z-10" size={48} />
                </button>
                <p className="text-jarvis-blue/70 mt-4 text-sm">
                  {listening ? 'Listening...' : 'Click to activate'}
                </p>
              </div>

              {/* Response Display */}
              <div className="bg-jarvis-darker/50 rounded-lg p-4 mb-4 min-h-[100px]">
                <p className="text-jarvis-blue/90 text-sm leading-relaxed">{response}</p>
              </div>

              {/* Command Input */}
              <div className="space-y-3">
                <input
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleCommand(command)}
                  placeholder="Type a command..."
                  className="w-full bg-jarvis-darker/50 jarvis-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-jarvis-blue/50 placeholder-jarvis-blue/30"
                />
                <button
                  onClick={() => handleCommand(command)}
                  className="w-full bg-jarvis-blue/20 hover:bg-jarvis-blue/30 text-jarvis-blue jarvis-border rounded-lg px-4 py-3 text-sm font-semibold transition-colors"
                >
                  Execute Command
                </button>
              </div>

              {/* Quick Commands */}
              <div className="mt-4">
                <p className="text-xs text-jarvis-blue/50 mb-2">Quick commands:</p>
                <div className="flex flex-wrap gap-2">
                  {['Show meetings', 'What time is it?', 'Volume up', 'WiFi status'].map((cmd) => (
                    <button
                      key={cmd}
                      onClick={() => handleCommand(cmd)}
                      className="text-xs bg-jarvis-darker/50 hover:bg-jarvis-blue/10 text-jarvis-blue/70 px-3 py-1 rounded border border-jarvis-blue/20 transition-colors"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Meetings */}
          <div className="space-y-6">
            <div className="jarvis-border jarvis-gradient rounded-xl p-6 glow">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="text-jarvis-blue" size={24} />
                <h2 className="text-xl font-semibold">Today's Schedule</h2>
              </div>

              <div className="space-y-3">
                {meetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="bg-jarvis-darker/50 jarvis-border rounded-lg p-4 hover:bg-jarvis-blue/5 transition-colors"
                  >
                    <h3 className="text-jarvis-blue font-semibold mb-1">{meeting.title}</h3>
                    <div className="flex items-center justify-between text-sm text-jarvis-blue/70">
                      <span>{meeting.time}</span>
                      <span>{meeting.duration}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleCommand('add meeting')}
                className="w-full mt-4 bg-jarvis-blue/20 hover:bg-jarvis-blue/30 text-jarvis-blue jarvis-border rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
              >
                + Add Meeting
              </button>
            </div>

            {/* System Status */}
            <div className="jarvis-border jarvis-gradient rounded-xl p-6 glow">
              <h3 className="text-lg font-semibold mb-4">System Status</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-jarvis-blue/70">Status</span>
                  <span className="text-green-400">Online</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-jarvis-blue/70">Active Modules</span>
                  <span className="text-jarvis-blue">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-jarvis-blue/70">Uptime</span>
                  <span className="text-jarvis-blue">99.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
